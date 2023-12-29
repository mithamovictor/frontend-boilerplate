import { combineReducers, configureStore } from '@reduxjs/toolkit';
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

const EXPIRY: number = 24 * 60 * 60;
const rootReducer = combineReducers({});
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
  whitelist: [],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export default store;
