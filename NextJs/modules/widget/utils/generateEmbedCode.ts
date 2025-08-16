// utils/generateEmbedCode.ts
export const generateEmbedCode = (
	configuration: Record<string, unknown>,
	baseUrl: string,
	scriptSrc: string,
  ): string => {
	const configJson = JSON.stringify(configuration, null, 2);
  
	const code = `
	  <!-- My Widget BEGIN -->
	  <div class="my-widget-container">
		<div class="my-widget-container__widget"></div>
		<script
		  type="text/javascript"
		  src="${baseUrl}${scriptSrc}"
		  async
		  data-config='${configJson}'
		></script>
	  </div>
	  <!-- My Widget END -->
	`;
  
	return code;
  };