
import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LoginForm } from './forms/LoginForm';
import { RegisterForm } from './forms/RegisterForm';

interface AuthFormProps {
  mode?: 'login' | 'register';
  redirectTo?: string;
  isAdmin?: boolean;
}

const AuthForm = ({ mode = 'login', redirectTo = '/dashboard', isAdmin = false }: AuthFormProps) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>(mode);

  return (
    <div className="w-full max-w-md bg-caldeira-900 p-6 rounded-lg border border-gold-500/20 shadow-xl">
      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'login' | 'register')}>
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="login">Login</TabsTrigger>
          <TabsTrigger value="register" disabled={isAdmin}>Cadastro</TabsTrigger>
        </TabsList>
        
        <TabsContent value="login">
          <LoginForm isAdmin={isAdmin} />
        </TabsContent>
        
        <TabsContent value="register">
          <RegisterForm />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AuthForm;
