import React from "react";
import { Stack, Box } from "@mui/material";
import { VideoCard, ChannelCard } from "../components";

const Videos = ({ videos, direction }) => {
  if (!videos?.length) return "Loading...";

  return (
    <Stack
      direction={direction || "row"}
      flexWrap="wrap"
      justifyContent="start"
      alignItems="start"
      gap={2}
    >
      {videos.map((singleVideo) => {
        const isChannel = singleVideo?.id?.channelId;
        const key =
          singleVideo?.id?.videoId || singleVideo?.id?.channelId || Math.random();

        return (
          <Box key={key}>
            {isChannel ? (
              <ChannelCard channelDetail={singleVideo} />
            ) : (
              <VideoCard video={singleVideo} />
            )}
          </Box>
        );
      })}
    </Stack>
  );
};

export default Videos;
