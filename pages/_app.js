import '@/styles/globals.css'
import Sidebar from '../components/Sidebar'
import {
  RecoilRoot,
  atom,
  selector,
  useRecoilState,
  useRecoilValue,
} from 'recoil';
import { RecoilEnv } from 'recoil';

RecoilEnv.RECOIL_DUPLICATE_ATOM_KEY_CHECKING_ENABLED = false;
export default function App({ Component, pageProps }) {
  return (
    <RecoilRoot>
      <Sidebar>
        <Component {...pageProps} />
      </Sidebar>
    </RecoilRoot>
    
  )
}
