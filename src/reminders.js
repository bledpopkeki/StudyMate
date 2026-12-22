import { Platform } from "react-native";

const api =
  Platform.OS === "web"
    ? null
    : require("expo-notifications");

const channel = "afatet";

api?.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function schedule(item) {

  if (!api) {
    throw Error(
      "Njoftimet funksionojnë në telefon."
    );
  }

  // Njoftimi një orë para afatit
  const at = item.due - 60 * 60 * 1000;

  if (at <= Date.now()) {
    throw Error(
      "Afati duhet të jetë më shumë se një orë larg."
    );
  }

  // Konfigurimi për Android
  if (Platform.OS === "android") {

    await api.setNotificationChannelAsync(
      channel,
      {
        name: "Afatet",
        importance: api.AndroidImportance.HIGH,
      }
    );

  }

  // Kërkimi i lejes për njoftime
  const permission =
    await api.requestPermissionsAsync();

  if (!permission.granted) {
    throw Error(
      "Lejo njoftimet në cilësimet e telefonit ose çaktivizo kujtesën."
    );
  }

  // Programimi i njoftimit
  return api.scheduleNotificationAsync({

    content: {
      title: item.subject + " • Edhe 1 orë",
      body: item.note,
      sound: "default",
    },

    trigger: {
      type: api.SchedulableTriggerInputTypes.DATE,
      date: new Date(at),
      channelId: channel,
    },

  });
}

// Anulimi i njoftimeve
export async function cancel(id) {

  if (id && api) {
    await api.cancelScheduledNotificationAsync(id);
  }

}