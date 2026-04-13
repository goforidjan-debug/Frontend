import { Page, Card, TextField, Button, Layout } from "@shopify/polaris";
import { useState } from "react";
import authFetch from "../utils/authFetch";

function Posts() {
  const [caption, setCaption] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");
  const [scheduledFor, setScheduledFor] = useState("");

  async function handleSubmit() {
    await authFetch("/posts/create", {
      method: "POST",
      body: JSON.stringify({ caption, mediaUrl, scheduledFor }),
    });

    setCaption("");
    setMediaUrl("");
    setScheduledFor("");
  }

  return (
    <Page title="Schedule a Post">
      <Layout>
        <Layout.Section>
          <Card sectioned>
            <TextField
              label="Caption"
              value={caption}
              onChange={setCaption}
            />
            <TextField
              label="Media URL"
              value={mediaUrl}
              onChange={setMediaUrl}
            />
            <TextField
              label="Schedule For (YYYY-MM-DD HH:mm)"
              value={scheduledFor}
              onChange={setScheduledFor}
            />
            <Button primary onClick={handleSubmit}>
              Schedule Post
            </Button>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}

export default Posts;