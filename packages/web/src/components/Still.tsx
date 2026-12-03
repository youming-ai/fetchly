/** A demo thumbnail, in its own colours. */
export function Still({ src, className = "" }: { src: string; className?: string }) {
	return (
		<span className={`relative block overflow-hidden bg-black/5 ${className}`}>
			<img src={src} alt="" className="h-full w-full object-cover" />
		</span>
	);
}
