import { ImageResponse } from "next/og"

export const size = {
  height: 32,
  width: 32,
}
export const contentType = "image/png"

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background: "#171717",
        color: "white",
        display: "flex",
        fontSize: 18,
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
