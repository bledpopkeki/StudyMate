import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
} from "react";

import {
  ActivityIndicator,
  Text,
  View,
  Button,
} from "react-native";

import AsyncStorage from
  "@react-native-async-storage/async-storage";

import { schedule, cancel } from "./reminders";

const key = "studymate.v1";

const Study = createContext(null);

export const useStudy = () => useContext(Study);

export function StudyProvider({ children }) {

  const [items, setItems] = useState(null);
  const [error, setError] = useState(false);

  const lock = useRef(false);

  // Leximi i të dhënave
  async function load() {

    setError(false);

    try {

      const saved = await AsyncStorage.getItem(key);

      const list = saved ? JSON.parse(saved) : [];

      if (!Array.isArray(list)) {
        throw Error();
      }

      setItems(list);

    } catch {
      setError(true);
    }
  }

  useEffect(() => {
    load();
  }, []);

  // Ruajtja dhe ndryshimi i të dhënave
  async function save(item, remove = false) {

    if (lock.current) {
      throw Error(
        "Prit derisa të përfundojë ruajtja."
      );
    }

    lock.current = true;

    let newId = null;

    try {

      if (!remove && item.remind && !item.done) {
        newId = await schedule(item);
      }

      const next = items.filter(
        (x) => x.id !== item.id
      );

      if (!remove) {
        next.unshift({
          ...item,
          notification: newId,
        });
      }

      await AsyncStorage.setItem(
        key,
        JSON.stringify(next)
      );

      setItems(next);

    } catch (e) {

      await cancel(newId).catch(() => {});
      throw e;

    } finally {
      lock.current = false;
    }

    if (item.notification) {

      await cancel(item.notification).catch(() =>
        alert("Kontrollo njoftimet e vjetra.")
      );

    }
  }

  // Shfaqja e gabimeve
  if (error) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          padding: 24,
        }}
      >
        <Text>
          Të dhënat nuk u lexuan.
        </Text>

        <Button
          title="Provo sërish"
          onPress={load}
        />
      </View>
    );
  }

  // Pamja gjatë ngarkimit
  if (!items) {
    return (
      <ActivityIndicator
        size="large"
        color="#166659"
        style={{ flex: 1 }}
      />
    );
  }

  return (
    <Study.Provider value={{ items, save }}>
      {children}
    </Study.Provider>
  );
}