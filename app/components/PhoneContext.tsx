"use client";

import { createContext, useContext } from "react";

const PhoneContext = createContext(false);

export const PhoneProvider = PhoneContext.Provider;
export const usePhone = () => useContext(PhoneContext);
