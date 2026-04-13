import { Page, Card, TextField, Button, Layout } from "@shopify/polaris";
import { useState, useEffect } from "react";
import authFetch from "../utils/authFetch";

function Media() {
  const [url, setUrl] = useState("");
  const [media, setMedia] = useState([]);

  async function upload() {
    await authFetch("/media/upload", {
      method: "POST",
      body: JSON.stringify({ url }),
    });
    setUrl("");
    loadMedia();
  }

  async function loadMedia() {
    const res = await authFetch("/media");
    if (res) setMedia(res);
  }

  useEffect(() => {
    loadMedia();
  }, []);

  return (
    <Page title="Media Library">
      <Layout>
        <Layout.Section>
          <Card sectioned>
            <TextField label="Media URL" value={url} onChange={setUrl} />
            <Button primary onClick={upload}>
              Upload
            </Button>
          </Card>

          <Card title="Uploaded Media">
            {media.map((m) => (
              <img
                key={m._id}
                src={m.url}
                alt="media"
                style={{ width: "100%", marginBottom: "10px" }}
              />
            ))}
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}

export default Media;