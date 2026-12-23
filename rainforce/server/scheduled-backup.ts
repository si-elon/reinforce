export async function writeScheduledBackup(
  scheduledTime: number,
  exportBackup: () => Promise<Response>,
  bucket: Pick<R2Bucket, "put">,
): Promise<void> {
  const date = new Date(scheduledTime).toISOString().slice(0, 10);
  const daily = await exportBackup();
  if (!daily.ok || !daily.body) throw new Error(`Rainforce backup export failed with HTTP ${daily.status}.`);
  await bucket.put(`daily/${date}.json`, daily.body, {
    httpMetadata: { contentType: "application/json" },
    customMetadata: { createdAt: new Date(scheduledTime).toISOString(), schedule: "daily" },
  });

  if (new Date(scheduledTime).getUTCDay() !== 0) return;
  const weekly = await exportBackup();
  if (!weekly.ok || !weekly.body) throw new Error(`Rainforce weekly backup export failed with HTTP ${weekly.status}.`);
  await bucket.put(`weekly/${date}.json`, weekly.body, {
    httpMetadata: { contentType: "application/json" },
    customMetadata: { createdAt: new Date(scheduledTime).toISOString(), schedule: "weekly" },
  });
}
