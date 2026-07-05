import React, { useState, useEffect } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { categories } from "../utils/constants";
import { Sidebar, Videos } from "../components";
import { fetchFromAPI } from "../utils/fetchFromAPI";

const Feed = () => {
  const [selectedCategory, setSelectedCategory] = useState("New");
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchVideos = async () => {
      setLoading(true);
      setError(null); // Reset error before fetching

      try {
        const data = await fetchFromAPI(`search?part=snippet&q=${selectedCategory}`);
        
        // Ensure the response structure contains items
        if (data && data.items) {
          setVideos(data.items);
        } else {
          setError("No videos found.");
        }
      } catch (err) {
        setError("Failed to fetch videos. Please try again.");
        console.error("Error fetching data: ", err);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, [selectedCategory]);

  return (
    <Stack sx={{ flexDirection: { sx: "column", md: "row" } }}>
      <Box
        sx={{
          height: { sx: "auto", md: "92vh" },
          borderRight: "1px solid #3d3d3d",
          px: { sx: 0, md: 2 },
        }}
      >
        <Sidebar
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
        <Typography
          className="copyright"
          variant="body2"
          sx={{ mt: 1.5, color: "#fff" }}
        >
          Copyright 2022 JSM Media
        </Typography>
      </Box>

      {/* NEW VIDEOS */}
      <Box p={2} sx={{ overflowY: "auto", height: "90vh", flex: 2 }}>
        <Typography
          variant="h4"
          fontWeight="bold"
          mb={2}
          sx={{ color: "white" }}
        >
          {selectedCategory} <span style={{ color: "#F31503" }}>videos</span>
        </Typography>

        {/* Error Handling */}
        {error && <Typography color="red">{error}</Typography>}

        {/* Loading State */}
        {loading ? (
          <Typography variant="h6" sx={{ color: "#fff" }}>Loading...</Typography>
        ) : (
          <Videos videos={videos} />
        )}
      </Box>
    </Stack>
  );
};

export default Feed;
