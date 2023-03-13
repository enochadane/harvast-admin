import { atom, selector } from "recoil";
import { recoilPersist } from 'recoil-persist'

const { persistAtom } = recoilPersist()

const loggedInState = atom({
    key: "logged-in-state",
    default: false,
    effects_UNSTABLE: [persistAtom],
});

export {
    loggedInState,
};