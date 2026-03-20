import React, { useEffect } from 'react';
import { useKeycloak } from '@react-keycloak/web';

type Props = {
  children: React.ReactNode;
};

const RequireAuth: React.FC<Props> = ({ children }) => {
  const { keycloak, initialized } = useKeycloak();

  useEffect(() => {
    if (!initialized) return;
    if (!keycloak.authenticated) {
      void keycloak.login();
    }
  }, [initialized, keycloak]);

  if (!initialized) return <div className="p-3 text-muted">Loading...</div>;
  if (!keycloak.authenticated) return <div className="p-3 text-muted">Redirecting to login...</div>;
  return <>{children}</>;
};

export default RequireAuth;

