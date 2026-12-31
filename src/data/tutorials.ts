/**
 * The videos on the Tutorials page, in the order they are shown.
 *
 * Upload the video to YouTube, then add an entry. `youtube` is the part after
 * `v=` in the video's address.
 *
 *   {
 *     youtube: "VIDEO_ID",
 *     title: { en: "Connect your first device", fr: "Connecter votre premier appareil" },
 *   },
 */
export type Tutorial = {
  youtube: string;
  title: { en: string; fr: string };
};

export const TUTORIALS: Tutorial[] = [
  {
    youtube: "Zd87j9Y1Dw8",
    title: { en: "Connect a device to Caytu", fr: "Connecter un appareil à Caytu (en anglais)" },
  },
];
