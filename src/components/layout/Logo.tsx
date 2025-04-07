import { Link } from 'react-router-dom';
const Logo = () => {
  return <Link to="/" className="flex-shrink-0 flex items-center">
      <div className="flex items-center">
        <img src="https://github.com/rdriguezFXR/AgoraSou---Assets/blob/main/Icon%20AgoraSou/Post%20para%20Instagram%20Feliz%20dia%20das%20Mulheres%20(1920%20x%20500%20px)%20(1080%20x%201080%20px)%20(1).png?raw=true" alt="Dia das Mulheres" className="h-20 w-20 mr-2 rounded-full" />
        
        <h1 className="text-2xl font-bold"><span className="text-gold-500">GRUPO</span> CALDEIRA</h1>
      </div>
    </Link>;
};
export default Logo;