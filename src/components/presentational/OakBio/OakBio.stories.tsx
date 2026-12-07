import { StoryObj, Meta } from "@storybook/nextjs";

import { OakBio } from "./OakBio";

const meta = {
  component: OakBio,
  title: "components/Presentational/OakBio",
  tags: ["autodocs"],

  argTypes: {
    imageSrc: { type: "string" },
    name: { type: "string" },
    title: { type: "string" },
    imageAlt: { type: "string" },
  },
} satisfies Meta<typeof OakBio>;

export default meta;

export const Default: StoryObj<typeof meta> = {
  args: {
    name: "Mr teacher",
    title: "Teacher at Oak National Academy",
    imageSrc:
      "https://www.thenational.academy/images/oak-national-academy-logo-512.png",
    imageAlt: "Oak National Academy Logo",
  },
};

export const WithoutRole: StoryObj<typeof meta> = {
  args: {
    name: "sarah jane",
    imageSrc:
      "https://www.thenational.academy/images/oak-national-academy-logo-512.png",
    title: " Oak National Academy",
    imageAlt: "Oak National Academy Logo",
  },
};

export const WithoutImage: StoryObj<typeof meta> = {
  args: {
    name: "Luke Triton",
    title: "Teacher",
    imageAlt: "",
  },
};

export const WithSlImage: StoryObj<typeof meta> = {
  args: {
    name: "Emily Gopaul",
    imageSrc:
      "http://localhost:3000/_next/image?url=https%3A%2F%2Fsanity-asset-cdn.thenational.academy%2Fimages%2Fcuvjke51%2Fproduction%2F4f80a3627af45b8abb8a7b2a1b92178d09a0eb1b-8192x5464.jpg&w=3840&q=75",
    imageAlt: "Art and design subject lead picture",
  },
};
