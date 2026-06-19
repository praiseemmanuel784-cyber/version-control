import { createReel } from "@/lib/actions/reels";

export default function CreateReelPage() {
  async function handleCreate(formData: FormData) {
    "use server"
    await createReel(formData)
  }

  return (
    <div className="flex items-center justify-center h-screen">
      <form action={handleCreate} className="p-4 border rounded-md space-y-4">
        <h1 className="text-2xl font-bold">Create a New Reel</h1>
        <div>
          <label htmlFor="video" className="block text-sm font-medium">Video URL</label>
          <input id="video" name="video" type="url" required className="mt-1 block w-full rounded-md border px-3 py-2 text-sm" />
        </div>
        <div>
          <label htmlFor="content" className="block text-sm font-medium">Caption</label>
          <input id="content" name="content" type="text" className="mt-1 block w-full rounded-md border px-3 py-2 text-sm" />
        </div>
        <button type="submit" className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white">Create Reel</button>
      </form>
    </div>
  );
}
