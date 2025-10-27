import { useParams } from "react-router-dom";


 
 const Produto = () => {
    const parametros = useParams();
    
    return <>
    Produto: {parametros.nome}
    <br /><br />
    Slug: {parametros.slug}
    </>;
    
};

export default Produto;