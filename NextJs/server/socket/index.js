const events = require('./events');
const rooms = require('./rooms');
const { parse } = require('url');
const { Server } = require('socket.io');
const {
  HubConnectionBuilder,
  HubConnectionState,
} = require('@microsoft/signalr');
let signalrHub;
let io;
let isSignalrListenersAdded = false;
let reconnectionAttempts = 0;
const maxReconnectionAttempts = 5;

const createSignalRConnection = () => {
  if (signalrHub) return signalrHub;
  return new HubConnectionBuilder()
    .withUrl(process.env.WEBSOCKET_URL, { withCredentials: true })
    .withAutomaticReconnect()
    .build();
};
const setupSignalREvents = (signalrHub, io) => {
  if (isSignalrListenersAdded) return;
  signalrHub.on(events.bourseIndex, (d) => {
    io.to(rooms.home).emit(events.bourseIndex, d);
    io.to(rooms.marketOverview).emit(events.bourseIndex, d);
  });

  signalrHub.on(events.otcIndex, (d) => {
    io.to(rooms.home).emit(events.otcIndex, d);
    io.to(rooms.marketOverview).emit(events.otcIndex, d);
  });

  signalrHub.on(events.equalWeightIndex, (d) => {
    io.to(rooms.home).emit(events.equalWeightIndex, d);
    io.to(rooms.marketOverview).emit(events.equalWeightIndex, d);
  });

  signalrHub.on(events.stockClosePrice, (d) => {
    io.to(rooms.stock(d.instrumentIsin)).emit(events.stockClosePrice, d);
    io.to(rooms.closeAndLastPrice).emit(events.stockClosePrice, d);
  });

  signalrHub.on(events.stockLastPrice, (d) => {
    io.to(rooms.stock(d.instrumentIsin)).emit(events.stockLastPrice, d);
    io.to(rooms.closeAndLastPrice).emit(events.stockLastPrice, d);
  });

  signalrHub.on(events.stockBestLimit, (d) => {
    io.to(rooms.stock(d.instrumentIsin)).emit(events.stockBestLimit, d);
  });
  signalrHub.on(events.bestLimitIntegration, (d) => {
    io.to(rooms.stock(d.instrumentIsin)).emit(events.bestLimitIntegration, d);
  });
  isSignalrListenersAdded = true;
};
const removeSignalREvents = (signalrHub) => {
  if (!isSignalrListenersAdded) return;

  signalrHub.off(events.bourseIndex);
  signalrHub.off(events.otcIndex);
  signalrHub.off(events.equalWeightIndex);
  signalrHub.off(events.stockClosePrice);
  signalrHub.off(events.stockLastPrice);
  signalrHub.off(events.stockBestLimit);
  signalrHub.off(events.bestLimitIntegration);

  isSignalrListenersAdded = false;
};
const setupIORooms = (socket) => {
  socket.on(events.joinRoom, (roomName) => {
    socket.join(roomName);
  });
  socket.on(events.joinRooms, (roomNames) => {
    roomNames.forEach((roomName) => {
      socket.join(roomName);
    });
  });

  socket.on(events.leaveRoom, (roomName) => {
    socket.leave(roomName);
  });

  socket.on(events.leaveRooms, (roomNames) => {
    roomNames.forEach((roomName) => {
      socket.leave(roomName);
    });
  });
  socket.on('error', (error) => {
    console.error(`Socket error: ${error}`);
    socket.disconnect();
  });
};
const webSocketHandler = (httpServer) => {
  if (!io) {
    io = new Server(httpServer, {
      transports: ['websocket'],
      reconnection: true, // Enable reconnection
      reconnectionAttempts: 3, // Number of attempts before giving up
      reconnectionDelay: 5000, // Initial delay between attempts (1 second)
      reconnectionDelayMax: 30000, // Maximum delay between attempts (5 seconds)
      timeout: 20000, // Connection timeout (20 seconds)
      autoConnect: true,
    });
    httpServer.on('upgrade', (req, socket, head) => {
      const { pathname } = parse(req.url, true);
      if (pathname !== '/_next/webpack-hmr') {
        io.engine.handleUpgrade(req, socket, head, (ws) => {
          io.engine.emit('connection', ws, req);
        });
      }
    });
    io.on('connection', (socket) => {
      const count = io.engine.clientsCount;
      if (count > 500) {
        console.log(`=== Socket io clients reached ${count} `);
        return;
      }
      setupIORooms(socket);
    });
  }
  const signalrHub = createSignalRConnection();
  if (HubConnectionState.Disconnected === signalrHub.state) {
    signalrHub
      .start()
      .then(() => {
        if (isSignalrListenersAdded) removeSignalREvents();
        setupSignalREvents(signalrHub, io);
      })
      .catch((e) => {
        if (reconnectionAttempts < maxReconnectionAttempts) {
          reconnectionAttempts++;
          const delay = Math.min(1000 * 2 ** reconnectionAttempts, 30000);
          setTimeout(() => webSocketHandler(httpServer), delay);
        } else {
          console.error(
            'Max reconnection attempts reached. SignalR connection failed.'
          );
        }
      });
  }
};

module.exports = webSocketHandler;
