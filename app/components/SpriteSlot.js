export default function SpriteSlot({ image, alt, variant }) {
  return (
    <div className={`sprite-slot ${variant}`}>
      {image ? (
        <img src={image} alt={alt} className="sprite-image" />
      ) : (
        <span>Imagem</span>
      )}
    </div>
  );
}
