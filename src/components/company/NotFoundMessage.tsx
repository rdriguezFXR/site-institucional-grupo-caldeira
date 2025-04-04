
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const NotFoundMessage = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold text-white mb-4">Empresa não encontrada</h1>
      <p className="text-gray-400 mb-8">
        A empresa que você está procurando não existe ou foi removida.
      </p>
      <Link to="/">
        <Button>Voltar para Home</Button>
      </Link>
    </div>
  );
};

export default NotFoundMessage;
