export const onRequestPost: PagesFunction = async (context) => {
  try {
    const body = await context.request.json() as { imageDataURL?: string }
    const imageDataURL = body?.imageDataURL
    if (!imageDataURL) return new Response(JSON.stringify({ error: 'no_image' }), { status: 400 })
    const base64 = imageDataURL.split(',')[1]
    const input = [
      { type: 'text', text: 'Ты нутриционист. Определи калории и БЖУ по фото. Верни строго JSON: {"calories": number, "proteins": number, "fats": number, "carbs": number, "note": string}' },
      { type: 'input_image', image: { base64 } }
    ]
    const resp = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${context.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ model: 'gpt-4o-mini', input, max_output_tokens: 300 })
    })
    const data = await resp.json()
    return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 500 })
  }
}