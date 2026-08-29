import { Toaster } from 'react-hot-toast';
import Home_V1 from "./(home)/home-v1/page";
import Wrapper from "./layout-wrapper/wrapper";


export const metadata = {
  title: "Accueil || Baraca - Trouver votre maison de rêvee",
};

export default function MainRoot() {
  return (
    <Wrapper>
      <Home_V1 />
      <Toaster />
    </Wrapper>
  );
}
