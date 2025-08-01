// File: SimpleAlert.tsx

import React from 'react';
import { Alert } from 'react-bootstrap';

interface SimpleAlertProps {
  show: boolean;
  message: string;
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark';
  onClose?: () => void;
  dismissible?: boolean;
}

const SimpleAlert: React.FC<SimpleAlertProps> = ({
  show,
  message,
  variant = 'info',
  onClose,
  dismissible = false,
}) => {
  if (!show) return null;

  return (
    <Alert
      variant={variant}
      onClose={dismissible ? onClose : undefined}
      dismissible={dismissible}
      className="mt-3"
    >
      {message}
    </Alert>
  );
};

export default SimpleAlert;
