import React, { useState } from "react";

import {
  View,
  ScrollView,
  Text,
  TextInput,
  Pressable,
  Switch,
  Platform,
  KeyboardAvoidingView,
  Alert
} from "react-native";

import {
  SafeAreaView
} from "react-native-safe-area-context";

import {
  router,
  useLocalSearchParams
} from "expo-router";

import { useStudy } from "../src/StudyContext";

import { s } from "../src/styles";

const {
  days,
  sections,
  average,
  ordered,
  dateText,
  validate,
  parseDate
} = require("../src/logic");

// Komponenti për plotësimin e fushave

function Field({ label, value, change, example }) {

  return (
    <View style={{ gap: 6 }}>

      <Text style={s.sub}>
        {label}
      </Text>

      <TextInput
        style={s.input}
        placeholder={example}
        placeholderTextColor="#727E91"
        value={value}
        onChangeText={change}
        maxLength={120}
      />

    </View>
  );
}

export default function Section() {

  const { section: kind } = useLocalSearchParams();

  const { items, save } = useStudy();

  const [form, setForm] = useState(null);

  const [error, setError] = useState("");

  const [busy, setBusy] = useState(false);

  const info = sections[kind];

  if (!info?.title) {
    return (
      <SafeAreaView>
        <Text onPress={() => router.replace("/")}>
          Kthehu te StudyMate
        </Text>
      </SafeAreaView>
    );
  }

  const list = ordered(items, kind);

  const deadline =
    kind === "detyrat" ||
    kind === "provimet";

  // Hapja e formularit

  function open(item) {

    const tomorrow = new Date();

    tomorrow.setDate(
      tomorrow.getDate() + 1
    );

    setError("");

    setForm(
      item || {
        kind,
        id: String(Date.now()),
        subject: "",
        note: "",
        grade: "",
        day: 0,
        date: dateText(tomorrow),
        time: "08:00",
        done: false,
        remind: false
      }
    );
  }

  // Ndryshimi i të dhënave

  const change = key => value => {

    setForm(current => ({
      ...current,
      [key]: value
    }));

  };

  // Ruajtja e të dhënave

  async function submit(item, remove = false) {

    if (busy) return;

    const warning = validate(item);

    if (warning && !remove) {
      setError(warning);
      return;
    }

    setBusy(true);
    setError("");

    try {

      await save(
        {
          ...item,

          subject: item.subject.trim(),

          note: item.note.trim(),

          due: deadline
            ? parseDate(item.date, item.time)
            : null
        },
        remove
      );

      setForm(null);

    } catch (e) {

      setError(
        e.message || "Ruajtja dështoi."
      );

    } finally {

      setBusy(false);

    }
  }

  // Fshirja e të dhënave

  function erase(item) {

    if (Platform.OS === "web") {

      if (window.confirm("Ta fshij këtë shënim?")) {
        submit(item, true);
      }

    } else {

      Alert.alert(
        "Ta fshij këtë shënim?",
        item.subject,
        [
          {
            text: "Anulo",
            style: "cancel"
          },
          {
            text: "Fshij",
            style: "destructive",
            onPress: () => submit(item, true)
          }
        ]
      );

    }
  }

  // Kthimi prapa

  function back() {

    if (form) {

      setForm(null);
      setError("");

    } else if (router.canGoBack()) {

      router.back();

    } else {

      router.replace("/");

    }
  }

  return (

    <SafeAreaView style={s.safe}>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={
          Platform.OS === "ios"
            ? "padding"
            : undefined
        }
      >

        <ScrollView
          key={form ? "edit" : "list"}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={s.page}
        >

          {/* Butoni prapa */}

          <View style={s.between}>

            <Pressable
              disabled={busy}
              onPress={back}
            >

              <Text style={s.link}>
                ← {form ? "Anulo" : "Kryefaqja"}
              </Text>

            </Pressable>

            {!form && (

              <Pressable
                style={s.button}
                onPress={() => open()}
              >

                <Text style={s.white}>
                  + Shto
                </Text>

              </Pressable>

            )}

          </View>

          {/* Titulli */}

          <Text style={s.title}>
            {info.title}
          </Text>

          <Text style={s.sub}>
            {info.hint}
          </Text>

          {/* Mesatarja e notave */}

          {kind === "notat" && !form && (

            <View style={s.hero}>

              <Text style={s.white}>
                Mesatarja e përgjithshme
              </Text>

              <Text
                style={[
                  s.title,
                  { color: "#93E5CA" }
                ]}
              >
                {average(items)}
              </Text>

            </View>

          )}

          {/* Formulari */}

          {form ? (

            <View style={s.panel}>

              <Field
                label="Lënda"
                value={form.subject}
                change={change("subject")}
                example="Matematikë"
              />

              {/* Ditët e javës */}

              {kind === "orari" && (

                <View style={s.row}>

                  {days.map((day, i) => (

                    <Pressable
                      key={day}

                      style={[
                        s.chip,
                        form.day === i && {
                          backgroundColor: "#166659"
                        }
                      ]}

                      onPress={() =>
                        change("day")(i)
                      }
                    >

                      <Text
                        style={
                          form.day === i
                            ? s.white
                            : s.sub
                        }
                      >
                        {day}
                      </Text>

                    </Pressable>

                  ))}

                </View>

              )}

              {/* Detyrat dhe provimet */}

              {deadline && (

                <>

                  <Field
                    label={
                      kind === "detyrat"
                        ? "Detyra"
                        : "Tema e provimit"
                    }
                    value={form.note}
                    change={change("note")}
                    example="Ekuacionet"
                  />

                  <Field
                    label="Data (DD.MM.VVVV)"
                    value={form.date}
                    change={change("date")}
                    example="25.12.2026"
                  />

                </>

              )}

              {/* Nota ose ora */}

              {kind === "notat" ? (

                <Field
                  label="Nota (1–5)"
                  value={form.grade}
                  change={change("grade")}
                  example="5"
                />

              ) : (

                <Field
                  label="Ora (24 orë)"
                  value={form.time}
                  change={change("time")}
                  example="08:30"
                />

              )}

              {/* Njoftimet */}

              {deadline &&
                !form.done &&
                Platform.OS !== "web" && (

                <View style={s.between}>

                  <Text
                    style={[
                      s.sub,
                      { flex: 1 }
                    ]}
                  >
                    Më kujto 1 orë më herët
                  </Text>

                  <Switch
                    value={form.remind}
                    onValueChange={change("remind")}
                  />

                </View>

              )}

              {/* Gabimet */}

              {!!error && (

                <Text style={s.danger}>
                  {error}
                </Text>

              )}

              {/* Butoni për ruajtje */}

              <Pressable
                disabled={busy}
                style={s.button}
                onPress={() => submit(form)}
              >

                <Text style={s.white}>
                  {busy ? "Duke ruajtur..." : "Ruaj"}
                </Text>

              </Pressable>

            </View>

          ) : (

            <>

              {!!error && (

                <Text style={s.danger}>
                  {error}
                </Text>

              )}

              {!list.length && (

                <View style={s.panel}>

                  <Text style={s.bold}>
                    Lista është bosh
                  </Text>

                  <Text style={s.sub}>
                    Prek "+ Shto" për të filluar.
                  </Text>

                </View>

              )}

              {/* Lista e të dhënave */}

              {list.map(item => (

                <View
                  key={item.id}
                  style={s.panel}
                >

                  <View style={s.between}>

                    <Text
                      style={[
                        s.bold,
                        { flex: 1 },
                        item.done && {
                          textDecorationLine:
                            "line-through"
                        }
                      ]}
                    >
                      {item.subject}
                    </Text>

                    <Text
                      style={[
                        s.chip,
                        {
                          color: info.color,
                          backgroundColor: info.bg,
                          fontWeight: "700"
                        }
                      ]}
                    >

                      {kind === "notat"
                        ? item.grade
                        : kind === "orari"
                        ? days[item.day] +
                          " · " +
                          item.time
                        : item.time}

                    </Text>

                  </View>

                  {deadline && (

                    <>

                      <Text style={s.sub}>
                        {item.note}
                      </Text>

                      <Text
                        style={[
                          s.sub,
                          !item.done &&
                          item.due < Date.now() &&
                          s.danger
                        ]}
                      >

                        {item.date}

                        {item.done
                          ? " · Përfunduar"
                          : item.due < Date.now()
                          ? " · Afati ka kaluar"
                          : item.notification &&
                            item.due - 3600000 > Date.now()
                          ? " · Kujtesë aktive"
                          : ""}

                      </Text>

                    </>

                  )}

                  {/* Butonat e veprimeve */}

                  <View style={s.row}>

                    {kind === "detyrat" && (

                      <Pressable
                        disabled={busy}
                        onPress={() =>
                          submit({
                            ...item,
                            done: !item.done,
                            remind: false
                          })
                        }
                      >

                        <Text style={s.link}>
                          {item.done
                            ? "Rihap"
                            : "✓ Përfundo"}
                        </Text>

                      </Pressable>

                    )}

                    <Pressable
                      disabled={busy}
                      onPress={() => open(item)}
                    >

                      <Text style={s.link}>
                        Ndrysho
                      </Text>

                    </Pressable>

                    <Pressable
                      disabled={busy}
                      onPress={() => erase(item)}
                    >

                      <Text
                        style={[s.link, s.danger]}
                      >
                        Fshij
                      </Text>

                    </Pressable>

                  </View>

                </View>

              ))}

            </>

          )}

        </ScrollView>

      </KeyboardAvoidingView>

    </SafeAreaView>

  );
}