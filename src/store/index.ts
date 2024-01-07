import { combineReducers, configureStore, Reducer } from '@reduxjs/toolkit';
import {
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  persistStore,
  persistReducer,
} from 'redux-persist';
import { useDispatch, TypedUseSelectorHook, useSelector } from 'react-redux';
import storage from 'redux-persist/lib/storage';
import expireReducer from 'redux-persist-expire';
import auth from './reducers/auth.ts';
import { Persistor } from 'redux-persist/es/types';

const EXPIRY: number = 24 * 60 * 60;
const rootReducer: Reducer = combineReducers({ auth });
const persistConfig = {
  key: 'root',
  storage,
  transforms: [
    expireReducer('root', {
      persistedAtKey: '__persisted_at',
      expireSeconds: EXPIRY,
      expiredState: {},
      autoExpire: true,
    }),
  ],
  whitelist: ['auth'],
};

const persistedReducer: Reducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor: Persistor = persistStore(store);

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export default store;
