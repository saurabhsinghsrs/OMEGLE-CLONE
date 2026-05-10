"use client";
import React, { useEffect, useRef } from "react";

function VideoRoom({ roomId }: { roomId: string }) {
  const zpRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const start = async () => {
      const { ZegoUIKitPrebuilt } =
        await import("@zegocloud/zego-uikit-prebuilt");
      const userId = crypto.randomUUID();
      const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
        Number(process.env.NEXT_PUBLIC_ZEGO_APP_ID),
        process.env.NEXT_PUBLIC_ZEGO_SERVER_SECRET!,
        roomId,
        userId,
        "stranger",
      );
      const zp = ZegoUIKitPrebuilt.create(kitToken);
      zpRef.current = zp;
      zpRef.current.joinRoom({
        container: containerRef.current,

        scenario: { mode: ZegoUIKitPrebuilt.OneONoneCall },
        showPrejoinView: false,
        showTextChat: true,
        maxUsers: 2,
      });
    };
    start();
    return () => {
      if (zpRef.current) {
        try {
          zpRef.current.leaveRoom();
          zpRef.current.destroy();
        } catch {
          zpRef.current = null;
        }
      }
    };
  }, [roomId]);
  return <div ref={containerRef} className="w-full h-[80vh]" />;
}

export default VideoRoom;

// chatgpt code for set the item for mobile but its not working but change the things little bit.

//   return (
//     <div className="w-full h-screen flex items-center justify-center bg-black">
//       <div
//         ref={containerRef}
//         className="w-full h-full sm:h-[90vh] md:h-[85vh] lg:h-[80vh] max-w-6xl rounded-xl overflow-hidden"
//       />
//     </div>
//   );
