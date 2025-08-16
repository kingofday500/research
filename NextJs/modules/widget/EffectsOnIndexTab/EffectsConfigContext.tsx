// EffectsConfigContext.ts
import { createContext, useContext } from "react";
import { IEffectsConfig } from "./model";

const EffectsConfigContext = createContext<IEffectsConfig | null>(null);

export const EffectsConfigProvider = ({
  config,
  children,
}: {
  config: IEffectsConfig;
  children: React.ReactNode;
}) => {
  return (
    <EffectsConfigContext.Provider value={config}>
      {children}
    </EffectsConfigContext.Provider>
  );
};

export const useEffectsConfig = () => {
  const context = useContext(EffectsConfigContext);
  if (!context) {
    throw new Error("useEffectsConfig must be used within an EffectsConfigProvider");
  }
  return context;
};