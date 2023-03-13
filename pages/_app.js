import '@/styles/globals.css'
import Sidebar from '../components/Sidebar'
import {
  RecoilRoot,
  atom,
  selector,
  useRecoilState,
  useRecoilValue,
} from 'recoil';

export default function App({ Component, pageProps }) {
  return (
    <RecoilRoot>
      <Sidebar>
        <Component {...pageProps} />
      </Sidebar>
    </RecoilRoot>
    
  )
}
