import React, { useState } from 'react';
import { AutoPlayVideo } from './components/AutoPlayVideo';
import './fonts.css';
import {
  AppleEducationBlock,
  SpamNewOptionProductApple,
  Header,
  ItemHeader,
  TextHeader,
  OptionsProductsApple,
  ItemOptionProductApple,
  ImageOptionsProductApple,
  TextOptionProductApple,
  BannerArea,
  PurchaseButton,
  BannerAreaButtons,
  BannerMacPro,
  SelectMac,
  OptionsMac,
  OptionMac
} from './AppStyled';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faApple } from '@fortawesome/free-brands-svg-icons';
import { faBagShopping, faMagnifyingGlass, faChevronRight } from '@fortawesome/free-solid-svg-icons';


import macBookAir from './assets/images/macAir.svg';
import macBookPro from './assets/images/macbookPro.svg';
import iMac from './assets/images/iMac.svg';
import macMini from './assets/images/macMini.svg';
import macStudio from './assets/images/macStudio.svg';
import macPro from './assets/images/macPro.svg';
import comparar from './assets/images/comparar.svg';
import telas from './assets/images/telas.svg';
import acessorios from './assets/images/acessorios.svg';
import os from './assets/images/os.svg';
import comprarMac from './assets/images/comprarMac.svg';
import macbook from './assets/images/macbook.mp4'
import infomacbook from './assets/images/macbookinfo.png'
import macbookProjpg from './assets/images/macbookpro.jpg'
import final from './assets/images/final.png'


function App() {

  const [optionMac, setOptionMac]: string = useState(true);

  return (

    <div>
      <Header>
        <ItemHeader>
          <FontAwesomeIcon style={{ color: '#f5f5f7', fontSize: '18px', opacity: '.8', cursor: 'pointer', marginTop: '-5px' }} icon={faApple} />
        </ItemHeader>
        <ItemHeader>
          <TextHeader>Loja</TextHeader>

        </ItemHeader>
        <ItemHeader>
          <TextHeader>Mac</TextHeader>
        </ItemHeader>
        <ItemHeader>
          <TextHeader>Ipod</TextHeader>
        </ItemHeader>
        <ItemHeader>
          <TextHeader>Iphone</TextHeader>
        </ItemHeader>
        <ItemHeader>
          <TextHeader>Watch</TextHeader>
        </ItemHeader>
        <ItemHeader>
          <TextHeader>AirPods</TextHeader>
        </ItemHeader>
        <ItemHeader>
          <TextHeader>TV e Casa</TextHeader>
        </ItemHeader>
        <ItemHeader>
          <TextHeader>Só na Apple</TextHeader>
        </ItemHeader>
        <ItemHeader>
          <TextHeader>Acessórios</TextHeader>
        </ItemHeader>
        <ItemHeader>
          <TextHeader>Suporte</TextHeader>
        </ItemHeader>
        <ItemHeader>
          <FontAwesomeIcon style={{ color: '#f5f5f7', fontSize: '12px', opacity: '.8', cursor: 'pointer' }} icon={faMagnifyingGlass} />
        </ItemHeader>
        <ItemHeader>
          <FontAwesomeIcon style={{ color: '#f5f5f7', fontSize: '12px', opacity: '.8', cursor: 'pointer' }} icon={faBagShopping} />
        </ItemHeader>
      </Header>

      <OptionsProductsApple>

        <ItemOptionProductApple>
          <ImageOptionsProductApple widthImage='72px' src={macBookAir} alt="macPro" />
          <TextOptionProductApple>MacBook Air
            <SpamNewOptionProductApple type="span-new-option">Novo</SpamNewOptionProductApple>
          </TextOptionProductApple>

        </ItemOptionProductApple>

        <ItemOptionProductApple>
          <ImageOptionsProductApple widthImage='72px' src={macBookPro} alt="macbookPro" />
          <TextOptionProductApple>macBook Pro
            <SpamNewOptionProductApple type="span-new-option">Novo</SpamNewOptionProductApple>
          </TextOptionProductApple>

        </ItemOptionProductApple>

        <ItemOptionProductApple>
          <ImageOptionsProductApple widthImage='50px' src={iMac} alt="headphone" />
          <TextOptionProductApple>IMac</TextOptionProductApple>
        </ItemOptionProductApple>

        <ItemOptionProductApple>
          <ImageOptionsProductApple widthImage='18px' src={macMini} alt="Ipad" />
          <TextOptionProductApple>Mac mini</TextOptionProductApple>
        </ItemOptionProductApple>

        <ItemOptionProductApple>
          <ImageOptionsProductApple widthImage='28px' src={macStudio} alt="macbook" />
          <TextOptionProductApple>Mac Studio</TextOptionProductApple>
        </ItemOptionProductApple>

        <ItemOptionProductApple>
          <ImageOptionsProductApple widthImage='42px' src={macPro} alt="macbook" />
          <TextOptionProductApple>Mac Pro</TextOptionProductApple>
        </ItemOptionProductApple>

        <ItemOptionProductApple>
          <ImageOptionsProductApple widthImage='45px' src={comparar} alt="macbook" />
          <TextOptionProductApple>Comparar</TextOptionProductApple>
        </ItemOptionProductApple>

        <ItemOptionProductApple>
          <ImageOptionsProductApple widthImage='90px' src={telas} alt="macbook" />
          <TextOptionProductApple>Telas</TextOptionProductApple>
        </ItemOptionProductApple>

        <ItemOptionProductApple>
          <ImageOptionsProductApple widthImage='34px' src={acessorios} alt="macbook" />
          <TextOptionProductApple>Acessórios</TextOptionProductApple>
        </ItemOptionProductApple>

        <ItemOptionProductApple>
          <ImageOptionsProductApple widthImage='40px' src={os} alt="macbook" />
          <TextOptionProductApple>Tahoe</TextOptionProductApple>
        </ItemOptionProductApple>

        <ItemOptionProductApple>
          <ImageOptionsProductApple widthImage='106px' src={comprarMac} alt="macbook" />
          <TextOptionProductApple>Comprar Mac</TextOptionProductApple>
        </ItemOptionProductApple>
      </OptionsProductsApple>

      <AppleEducationBlock><p>
        Economize na compra do Macbook Air e do Macbook Pro de 13 polegadas na Apple Store Educacional*.
        <a href='https://apple.com.br'>Comprar <FontAwesomeIcon style={{ fontSize: 9 }} icon={faChevronRight} />
        </a></p></AppleEducationBlock>

      <BannerArea>
        <SpamNewOptionProductApple>Novo</SpamNewOptionProductApple>
        <h1>MacBook Air</h1>
        <h2>Livre, leve e voa.</h2>
        <p>A partir de R$ 13.999</p>

        <BannerAreaButtons>
          <PurchaseButton background="#0071e3" color="white"> Comprar</PurchaseButton>
          <PurchaseButton background="transparent" underline={true} color="#0071e3" >Saiba Mais<FontAwesomeIcon style={{ fontSize: 11, marginLeft: 5 }} icon={faChevronRight} /></PurchaseButton>
        </BannerAreaButtons>


        <AutoPlayVideo src={macbook} width="100%" style={{ marginTop: '0px', borderRadius: '0px', marginBottom: '15px' }} />
        <img src={infomacbook} width="1280px" />

      </BannerArea>

      <BannerMacPro>
        <SpamNewOptionProductApple>Novo</SpamNewOptionProductApple>
        <h1>MacPro de 13 pol.</h1>
        <h2>Pro em qualquer Lugar.</h2>
        <p>A partir de R$ 15.299</p>

        <BannerAreaButtons>
          <PurchaseButton background="#0071e3" color="white"> Comprar</PurchaseButton>
          <PurchaseButton background="transparent" underline={true} color="#0071e3" >Saiba Mais<FontAwesomeIcon style={{ fontSize: 11, marginLeft: 5 }} icon={faChevronRight} /></PurchaseButton>
        </BannerAreaButtons>

        <ImageOptionsProductApple src={macbookProjpg} widthImage='75%' marginTop='55px' />
      </BannerMacPro>

      <SelectMac>
        <ImageOptionsProductApple src={final} widthImage='2500px' marginTop = '-180px' marginBottom='-250px' />

      </SelectMac>

    </div>


  );
}

export default App;
