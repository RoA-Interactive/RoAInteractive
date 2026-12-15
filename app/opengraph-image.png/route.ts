import { createElement } from "react";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

const imageSize = {
  width: 1200,
  height: 630,
};

export function GET() {
  const image = createElement(
    "div",
    {
      style: {
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        backgroundColor: "#11120f",
        color: "#f7f4e8",
        fontFamily: "Arial, Helvetica, sans-serif",
      },
    },
    createElement(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 22,
          letterSpacing: 4,
          textTransform: "uppercase",
        },
      },
      createElement(
        "span",
        { style: { color: "#d7f45b", fontWeight: 800 } },
        "RoA",
      ),
      createElement(
        "span",
        { style: { color: "#aaa99e" } },
        "Interactive / Independent games",
      ),
    ),
    createElement(
      "div",
      { style: { display: "flex", flexDirection: "column" } },
      createElement(
        "span",
        {
          style: {
            color: "#d7f45b",
            fontSize: 19,
            letterSpacing: 5,
            textTransform: "uppercase",
          },
        },
        siteConfig.name,
      ),
      createElement(
        "span",
        {
          style: {
            marginTop: 16,
            fontSize: 76,
            lineHeight: 1.03,
            fontWeight: 800,
            letterSpacing: -3,
          },
        },
        "Games made",
      ),
      createElement(
        "span",
        {
          style: {
            color: "#d7f45b",
            fontSize: 76,
            lineHeight: 1.03,
            fontWeight: 800,
            letterSpacing: -3,
          },
        },
        "to be shared.",
      ),
    ),
    createElement(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1px solid #44453c",
          paddingTop: 22,
          color: "#c5c3b6",
          fontSize: 17,
          letterSpacing: 2,
          textTransform: "uppercase",
        },
      },
      createElement("span", null, "Independent minds. Creative worlds."),
      createElement("span", null, "roa.co.in"),
    ),
  );

  return new ImageResponse(image, imageSize);
}
