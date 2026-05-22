import { ImageResponse } from "next/og"

export const size = {
  height: 180,
  width: 180,
}
export const contentType = "image/png"

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background: "#171717",
        color: "white",
        display: "flex",
        fontSize: 96,
        fontWeight: 700,
        height: "100%",
        justifyContent: "center",
        width: "100%",
      }}
    >
      N
    </div>,
    { ...size }
  )
}
