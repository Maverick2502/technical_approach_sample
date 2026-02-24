import { useDispatch, useSelector } from "react-redux";

import type { AppDispatchT, RootStateT } from "@app/store/appStore";

export const useAppDispatch = useDispatch.withTypes<AppDispatchT>();
export const useAppSelector = useSelector.withTypes<RootStateT>();
