import styled from "styled-components";

interface ImageOptionProductAppleType {
    widthImage?: string
    marginTop?: string
    marginBottom?: string
}

interface SpamNewOptionProductAppleType{
    type?: string;
}
interface backgroundType{
    background: string;
    color: string;
    underline?: boolean;


}

interface OptionMacType{
    selected: boolean;
    width?: string;
    right?: boolean;

}

export const Header = styled.div`
    height: 48px;
    max-height: 44px;
    min-width: 1024px;
    width: 100%;
    background: rgba(0,0,0,0.8);
    z-index: 9999;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 47px;
`;

export const ItemHeader = styled.div`
    display: flex;
    
`;

export const TextHeader = styled.div`
    font-size: 13px;
    color: #f5f5f7;
    font-family: 'MyriadProRegular';
    opacity: .8;
    cursor: pointer;
    letter-spacing: -.01em;


`;

export const OptionsProductsApple = styled.div`
    position: relative;
    height: 100%;
    display: flex;
    z-index: 1;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    height: 105px;
    background-color: white;
    gap: 35px;
    
    

`;

export const ItemOptionProductApple = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 15px;
    cursor: pointer;
        }
`;

export const ImageOptionsProductApple = styled.img<ImageOptionProductAppleType>`
    width: ${(props) => props.widthImage ? props.widthImage : '37px'};
    margin-top: ${(props) => props.marginTop ? props.marginTop : '0px'}
    margin-bottom: ${(props) => props.marginBottom ? props.marginBottom : '0px'}
   

`;

export const TextOptionProductApple = styled.a `
    font-family: 'MyriadProRegular';
    color: rgba(0,0,0,0.8);
    font-size: 12px;
    margin-top: -5px;
    flex-direction: column;
    align-items: center;
    display: flex;

`;

export const SpamNewOptionProductApple = styled.span<SpamNewOptionProductAppleType>`
    font-family: 'MyriadProRegular';
    color: #f56300;
    font-size: ${(props) => props.type === 'span-new-option' ? '10px' : '17px'};
    font-weight: ${(props) => props.type === 'span-new-option' ? '400' : 'bold'};
    position: ${(props) => props.type === 'span-new-option' ? 'absolute'  : 'relative'};
    margin-top: ${(props) => props.type === 'span-new-option' ? '12px' : '-25px'};
    margin-bottom: ${(props) => props.type === 'span-new-option' ? '0px' : '-35px'};
    
`;

export const AppleEducationBlock = styled.div`
    height: 38px;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    background: #e9e9eeff;
    color: rgba(0,0,0,0.8);
    margin-top: 30px
    letter-spacing: -.16em;
    

    p{
        font-family: 'MyriadProRegular';
        font-size: 12px;
        font-weight: 400;

    
        a{
            color: #06c;
            text-decoration: none;
        }

        a:hover {
            text-decoration: underline;
        
        }
    }



`;

export const BannerArea = styled.div`
    min-height: 700px;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 60px 0;
    
    h1{
    font-size: 56px;
    color: #1d1d1f;
    font-family: 'MyriadProRegular';
    font-weight: bold;
    
    }

    h2{
    font-size: 28px;
    color: #1d1d1f;
    font-family: 'MyriadProRegular';
    font-weight: bold;
    margin-top: -40px;
    
    }

    p{
    font-size: 17px;
    color: #1d1d1f;
    font-family: 'MyriadProLight';
    font-weight: bold;
    margin-top: -3px;

    }


`;

export const PurchaseButton = styled.button<backgroundType>`
    cursor: pointer;
    display: inline-block;
    text-align: center;
    white-space: nowrap;
    font-size: 17px;
    line-height: 1.17648;
    font-weight: 400;
    font-family: 'MyriadProRegular';
    color: ${(props) => props.color};
    background: ${(props) => props.background};
    padding-left: 16px;
    padding-right: 16px;
    padding-top: 8px;
    padding-bottom: 8px;
    border-radius: 980px;
    border: none;
    font-family: 'MyriadProRegular';
    
    &:hover {
        text-decoration: ${(props) => props.underline ? 'underline' : 'none'}
    }
`;
export const BannerAreaButtons = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap: 12px;
`;

export const BannerMacPro = styled.div`
    z-index: 1;
    position: relative;
    min-height: 608px;
    background-color: white;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 85px 0;
    background-color: #000000;
    
    h1{
    font-size: 56px;
    color: white;
    font-family: 'MyriadProRegular';
    font-weight: bold;
    
    }

    h2{
    font-size: 28px;
    color: white;
    font-family: 'MyriadProRegular';
    font-weight: bold;
    margin-top: -40px;
    
    }

    p{
    font-size: 17px;
    color: white;
    font-family: 'MyriadProLight';
    font-weight: bold;
    margin-top: -3px;

    }


`;
export const SelectMac = styled.div`
    padding: 100px 30px;
    height: 800px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    h1{
    font-size: 40px;
    color: black;
    font-family: 'MyriadProRegular';
    font-weight: bold;
    margin-top: 2px;
    }

`;

export const OptionsMac = styled.div`
    height: 40px;
    width: 200px;
    border-bottom: 1px solid #d2d2d7;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: flex-start;

`;

export const OptionMac = styled.div<OptionMacType>`
    color: ${(props) => props.selected ? '#1d1d1f' : '#6e6e73;' }
    font-family: 'MyriadProRegular';
    font-size: 17px;
    width: ${(props) => props.width };
    height: 100%;
    border-bottom: 1px solid ${(props) => props.selected ? '#1D1D1F' : '#d2d2d7'};
    cursor: pointer;
    text-align: ${(props) => props.right ? 'right' : 'left' };
    padding-bottom: 8px;
    

`;
