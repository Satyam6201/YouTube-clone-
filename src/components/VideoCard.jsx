import React from "react";
import { Link } from "react-router-dom";
import { Typography, Card, CardContent, CardMedia } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import {
  demoThumbnailUrl,
  demoVideoUrl,
  demoVideoTitle,
  demoChannelUrl,
  demoChannelTitle,
} from "../utils/constants";

const VideoCard = ({
  video: {
    id: { videoId } = {},
    snippet = {},
  } = {},
}) => {
  const {
    thumbnails,
    title = demoVideoTitle,
    channelId,
    channelTitle = demoChannelTitle,
  } = snippet;

  const safeVideoId = videoId || "cV2gBU6hKfY";
  const thumbnailUrl = thumbnails?.high?.url || demoThumbnailUrl;

  return (
    <Card
      sx={{
        width: { xs: "100%", sm: "358px", md: "320px" },
        boxShadow: "none",
        borderRadius: 0,
      }}
    >
      <Link to={`/video/${encodeURIComponent(safeVideoId)}`}>
        <CardMedia
          image={thumbnailUrl}
          alt={title}
          sx={{ width: { xs: "100%", sm: "358px" }, height: 180 }}
        />
      </Link>
      <CardContent sx={{ backgroundColor: "#1E1E1E", height: "106px" }}>
        <Link to={`/video/${encodeURIComponent(safeVideoId)}`}>
          <Typography variant="subtitle1" fontWeight="bold" color="#FFF">
            {title.slice(0, 60)}
          </Typography>
        </Link>
        <Link
          to={`/channel/${encodeURIComponent(channelId || "UCdemoChannel")}`}
        >
          <Typography variant="subtitle2" color="gray">
            {channelTitle}
            <CheckCircleIcon
              sx={{ fontSize: "12px", color: "gray", ml: "5px" }}
            />
          </Typography>
        </Link>
      </CardContent>
    </Card>
  );
};

export default VideoCard;
