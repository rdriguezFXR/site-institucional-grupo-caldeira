
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar } from "lucide-react";

interface ProductLaunch {
  id: string;
  name: string;
  description: string;
  date: string;
  image?: string;
  link?: string;
}

interface UserUpcomingProductsProps {
  launches: ProductLaunch[];
}

const UserUpcomingProducts: React.FC<UserUpcomingProductsProps> = ({ launches }) => {
  if (!launches || !launches.length) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Próximos Lançamentos</CardTitle>
          <CardDescription>Fique por dentro das novidades</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-6">
            Não há lançamentos programados no momento.
          </p>
          <div className="text-center">
            <Link to="/empresas/agora-sou" className="text-gold-500 hover:underline">
              Confira nossa linha de produtos Agora Sou
            </Link>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Próximos Lançamentos</CardTitle>
        <CardDescription>Fique por dentro das novidades</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {launches.map((launch) => (
            <div key={launch.id} className="flex items-start space-x-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src={launch.image} alt={launch.name} />
                <AvatarFallback className="bg-gold-200 text-gold-700">
                  {launch.name.substring(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="space-y-1">
                <h4 className="font-medium">
                  {launch.link ? (
                    <Link to={launch.link} className="hover:text-gold-500 transition-colors">
                      {launch.name}
                    </Link>
                  ) : (
                    launch.name
                  )}
                </h4>
                <p className="text-sm text-muted-foreground">{launch.description}</p>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="mr-1 h-4 w-4" />
                  <span>{launch.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 text-center">
          <Link to="/empresas/agora-sou" className="text-gold-500 hover:underline">
            Ver todos os produtos Agora Sou
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default UserUpcomingProducts;
