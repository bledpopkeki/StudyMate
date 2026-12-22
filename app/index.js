import React, {
  useState,
  useEffect
} from "react";

import {
  View,
  ScrollView,
  Text,
  Pressable
} from "react-native";

import {
  SafeAreaView
} from "react-native-safe-area-context";

import { router } from "expo-router";

import { useStudy } from "../src/StudyContext";

import { s } from "../src/styles";

const {
  days,
  sections,
  dateText,
  average,
  ordered
} = require("../src/logic");

export default function Home() {

  const { items } = useStudy();

  const [now, setNow] = useState(new Date());

  // Përditësimi i kohës
  useEffect(() => {

    const timer = setInterval(() => {
      setNow(new Date());
    }, 30000);

    return () => clearInterval(timer);

  }, []);

  // Dita e sotme
  const day = (now.getDay() + 6) % 7;

  // Orari i sotëm
  const today = ordered(items, "orari").filter(
    x => x.day === day
  );

  // Afatet e ardhshme
  const deadlines = items
    .filter(
      x =>
        x.due &&
        !x.done &&
        x.due >= now.getTime()
    )
    .sort((a, b) => a.due - b.due);

  const first = deadlines[0];

  return (

    <SafeAreaView style={s.safe}>

      <ScrollView contentContainerStyle={s.page}>

        {/* Data e sotme */}

        <Text style={s.label}>
          {days[day].toUpperCase()}
          {" / "}
          {dateText(now)}
        </Text>

        {/* Titulli */}

        <Text style={s.title}>
          StudyMate
        </Text>

        {/* Afati i ardhshëm */}

        <Pressable
          style={s.hero}
          onPress={() =>
            router.push(
              "/" + (first?.kind || "detyrat")
            )
          }
        >

          <Text
            style={[
              s.label,
              { color: "#93E5CA" }
            ]}
          >
            AFATI I RADHËS ↗
          </Text>

          <Text
            style={[
              s.title,
              {
                color: "white",
                fontSize: 25
              }
            ]}
          >
            {first
              ? first.subject
              : "Shto afatin e parë"}
          </Text>

          {first && (
            <Text style={s.white}>
              {first.note}
            </Text>
          )}

          <Text
            style={[
              s.sub,
              { color: "#D2DFE9" }
            ]}
          >
            {first
              ? sections[first.kind].title +
                " · " +
                first.date +
                " · " +
                first.time
              : "Nuk ke afate të ardhshme."}
          </Text>

        </Pressable>

        {/* Katër kategoritë kryesore */}

        <View style={s.grid}>

          {Object.entries(sections).map(
            ([key, section]) => {

              const count = items.filter(
                x =>
                  x.kind === key &&
                  !x.done &&
                  (
                    key !== "provimet" ||
                    x.due >= now.getTime()
                  )
              ).length;

              const info = {
                orari: count + " orë në javë",

                detyrat:
                  count + " pa përfunduar",

                provimet:
                  count + " në vijim",

                notat:
                  "Mesatarja " + average(items)
              };

              return (

                <Pressable
                  key={key}

                  style={({ pressed }) => [
                    s.panel,
                    {
                      width: "48%",
                      opacity: pressed ? 0.65 : 1
                    }
                  ]}

                  onPress={() =>
                    router.push("/" + key)
                  }
                >

                  <View style={s.between}>

                    <Text
                      style={[
                        s.icon,
                        {
                          backgroundColor: section.bg,
                          color: section.color
                        }
                      ]}
                    >
                      {section.icon}
                    </Text>

                    <Text style={s.sub}>
                      ↗
                    </Text>

                  </View>

                  <Text style={s.bold}>
                    {section.title}
                  </Text>

                  <Text style={s.sub}>
                    {info[key]}
                  </Text>

                </Pressable>

              );
            }
          )}

        </View>

        {/* Orari i ditës */}

        <View style={s.between}>

          <Text style={s.bold}>
            Mësimi sot
          </Text>

          <Pressable
            onPress={() => router.push("/orari")}
          >

            <Text style={s.link}>
              Orari →
            </Text>

          </Pressable>

        </View>

        {today.length === 0 && (

          <Text style={s.sub}>
            S’ke orë të regjistruara për sot.
          </Text>

        )}

        {today.map(x => (

          <View
            key={x.id}
            style={[s.panel, s.row]}
          >

            <Text style={s.link}>
              {x.time}
            </Text>

            <Text
              style={[
                s.bold,
                { flex: 1 }
              ]}
            >
              {x.subject}
            </Text>

          </View>

        ))}

      </ScrollView>

    </SafeAreaView>

  );
}