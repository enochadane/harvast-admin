import { atom, selector } from "recoil";
import { recoilPersist } from 'recoil-persist'

const { persistAtom } = recoilPersist()

const loggedInState = atom({
    key: "logged-in-state",
    default: false,
    effects_UNSTABLE: [persistAtom],
});

const showCreateNoticeModal = atom({
    key: "create-notice-modal",
    default: false,
});

const noticeData = atom({
    key: "notice-data",
    default: {},
});

const jwtToken = atom({
    key:'jwt-token',
    default: '',
    effects_UNSTABLE: [persistAtom],
})

const environment = atom({
    key:'environment',
    default: 'dev',
    effects_UNSTABLE: [persistAtom],
})

const teamsData = atom({
    key: 'teams-data',
    default: [],
    effects_UNSTABLE: [persistAtom]
})

export {
    loggedInState,showCreateNoticeModal, noticeData,jwtToken, environment,teamsData
};