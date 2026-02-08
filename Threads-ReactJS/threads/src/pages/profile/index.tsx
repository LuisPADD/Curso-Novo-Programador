import { TextoBiografia,Biografia, Container, Logo, Header, DivFoto, DivNome, DivNomePerfil, Nome, NomePerfil, BotaoThreads, FotoPerfil } from "./styled";
import LogoSVG from '../../assets/image/logo.svg';
import Perfil from '../../assets/image/perfil.jpeg';

const Profile = () => {

    return(
            <Container>
                <Logo src={LogoSVG} alt="logo" />

                <Header>
                    <DivNome>
                        
                        <Nome>Virgil Sparda<br /></Nome>

                        <DivNomePerfil>
                            <NomePerfil>virgils</NomePerfil>
                             <BotaoThreads>Threads.net</BotaoThreads>                           
                        </DivNomePerfil>
                        
                        
                    </DivNome>
                    <DivFoto>
                        <FotoPerfil src={Perfil} alt="FotoPerfil"></FotoPerfil>
                    </DivFoto>
                </Header>

                <Biografia>
                    <TextoBiografia>aaaaaaaaaaa</TextoBiografia>
                </Biografia>
            </Container>
    );

}

export default Profile;