
import { Link } from 'react-router-dom';

const Logo = () => {
  return (
    <Link to="/" className="flex-shrink-0 flex items-center">
      <div className="flex items-center">
        <img 
          src="https://github.com/rdriguezFXR/AgoraSou---Assets/blob/main/Icon%20AgoraSou/Post%20para%20Instagram%20Feliz%20dia%20das%20Mulheres%20(1920%20x%20500%20px)%20(1080%20x%201080%20px)%20(1).png?raw=true" 
          alt="Dia das Mulheres" 
          className="h-10 w-10 mr-2 rounded-full"
        />
        <div className="h-10 w-10 mr-2">
          <svg viewBox="0 0 1084 1084" className="h-full w-full text-foreground">
            <path fill="currentColor" d="M542,103C800,103 1010,313 1010,571C1010,829 800,1039 542,1039C404,1039 281,982 191,891C101,800 74,677 74,571C74,313 284,103 542,103ZM542,196C336,196 167,365 167,571C167,777 336,946 542,946C748,946 917,777 917,571C917,365 748,196 542,196ZM631,515L631,788L538,788L538,515L309,515L309,422L631,422L631,515Z" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold"><span className="text-gold-500">GRUPO</span> CALDEIRA</h1>
      </div>
    </Link>
  );
};

export default Logo;
