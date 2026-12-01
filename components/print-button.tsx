'use client'

/** Nyomtatás vagy mentés PDF-ként; a fájl neve az ajánlat száma lesz. */
export function PrintButton({ fileName }: { fileName: string }) {
  return (
    <button type="button" onClick={() => {
      const title = document.title
      document.title = fileName
      window.addEventListener('afterprint', () => (document.title = title), { once: true })
      window.print()
    }}>Mentés PDF-ben / nyomtatás</button>
  )
}
