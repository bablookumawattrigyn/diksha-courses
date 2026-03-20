import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { store } from './store/store';
// import { ReactKeycloakProvider } from '@react-keycloak/web';
// import { keycloak } from './auth/keycloak';
import App from './App';
import './styles/index.scss';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '@fontsource/poppins'; // default weight 400
import '@fontsource/poppins/300.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import '@fontsource/poppins/800.css';
import '@fontsource/poppins/900.css';

// Prevent "ligature text" flash for Material Symbols on first paint.
(() => {
  const root = document.documentElement;
  const markReady = () => root.classList.add('ms-ready');
  try {
    // In older browsers FontFaceSet may not exist; fail open.
    const fonts = (document as any).fonts as FontFaceSet | undefined;
    if (!fonts || typeof (fonts as any).load !== 'function') {
      markReady();
      return;
    }
    // Don't block forever if fonts fail to load.
    const timeout = window.setTimeout(markReady, 3000);
    (fonts as any).load('1em "Material Symbols Outlined"')
      .then(() => {
        window.clearTimeout(timeout);
        markReady();
      })
      .catch(() => {
        window.clearTimeout(timeout);
        markReady();
      });
  } catch {
    markReady();
  }
})();

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <Provider store={store}>
      {/* <ReactKeycloakProvider
        authClient={keycloak}
        initOptions={{
          onLoad: 'check-sso',
          pkceMethod: 'S256',
          checkLoginIframe: false,
        }}
      > */}
        <BrowserRouter>
          <App />
        </BrowserRouter>
      {/* </ReactKeycloakProvider> */}
    </Provider>
  </React.StrictMode>
);
