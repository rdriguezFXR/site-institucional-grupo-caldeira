
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { User, LogOut } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const UserMenu = () => {
  const navigate = useNavigate();
  const { user, profile, signOut } = useAuth();

  const handleLogin = () => {
    navigate('/login');
  };
  
  if (!user) {
    return (
      <Button 
        variant="outline" 
        className="border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-background"
        onClick={handleLogin}
      >
        Acessar
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="border-gold-500">
          <User className="h-4 w-4 mr-2 text-gold-500" />
          <span className="text-gold-500 max-w-[100px] truncate">
            {profile?.name || user.email}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => navigate('/dashboard')}>
          Meu Dashboard
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => navigate('/dashboard/orcamentos')}>
          Meus Orçamentos
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={signOut} className="text-red-500">
          <LogOut className="h-4 w-4 mr-2" />
          Sair
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserMenu;
