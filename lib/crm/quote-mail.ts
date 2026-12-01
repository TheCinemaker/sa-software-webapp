// Az ügyfélnek menő, árajánlatos levél szövege.

const escape = (text: string) => text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)

export function quoteMail({ message, link, number, signature }: { message: string; link: string; number: string; signature: string }) {
  const text = `${message}\n\nAz árajánlat (${number}) itt nyitható meg és menthető PDF-ben:\n${link}\n\n--\n${signature}\n`
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#0b1220">
<p style="white-space:pre-wrap;margin:0 0 24px">${escape(message)}</p>
<p style="margin:0 0 24px"><a href="${escape(link)}" style="display:inline-block;padding:12px 22px;background:#0a63c9;color:#ffffff;text-decoration:none;font-weight:bold">Árajánlat megnyitása (${escape(number)})</a></p>
<p style="margin:0 0 24px;font-size:13px;color:#5d6677">A megnyíló oldalon PDF-ben is elmentheted. Ha a gomb nem működik, másold be ezt a címet a böngészőbe:<br>${escape(link)}</p>
<p style="white-space:pre-wrap;margin:0;padding-top:16px;border-top:1px solid #dde3ec;font-size:13px;color:#5d6677">${escape(signature)}</p>
</div>`
  return { text, html }
}
