import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../../../context/AuthContextProvider';

export default function AuthRoute({ children }) {
  const { token } = useContext(AuthContext);

  if (token) return <Navigate to="/home" />;

  return <>{children}</>;
}