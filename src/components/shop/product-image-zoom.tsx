import { useState } from "react";
import { RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

export function ProductImageZoom({ image, name }: { image: string; name: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="ghost" className="detail-photo" onClick={() => setOpen(true)} aria-label="Ampliar imagem">
        <img src={image} alt={name} />
        <span className="detail-zoom-icon"><ZoomIn aria-hidden="true" /></span>
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="product-zoom-dialog" aria-describedby={undefined}>
          <DialogTitle className="sr-only">{name} — imagem ampliada</DialogTitle>
          <TransformWrapper minScale={1} maxScale={5} centerOnInit wheel={{ step: 0.002 }} doubleClick={{ step: 1 }}>
            {({ zoomIn, zoomOut, resetTransform }) => (
              <>
                <TransformComponent wrapperClass="product-zoom-surface" contentClass="product-zoom-content">
                  <img src={image} alt={name} draggable={false} />
                </TransformComponent>
                <div className="product-zoom-controls">
                  <Button variant="secondary" size="icon" title="Diminuir zoom" aria-label="Diminuir zoom" onClick={() => void zoomOut()}><ZoomOut /></Button>
                  <Button variant="secondary" size="icon" title="Restaurar imagem" aria-label="Restaurar imagem" onClick={() => void resetTransform()}><RotateCcw /></Button>
                  <Button variant="secondary" size="icon" title="Aumentar zoom" aria-label="Aumentar zoom" onClick={() => void zoomIn()}><ZoomIn /></Button>
                </div>
              </>
            )}
          </TransformWrapper>
        </DialogContent>
      </Dialog>
    </>
  );
}