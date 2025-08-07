
import React from "react";
import LayoutSelector from "./layouts/LayoutSelector";

interface AlbumSlideProps {
  event: string;
  images: string[];
  narrative: React.ReactNode;
  blurbs?: string[];
  isActive: boolean;
  finalStatement?: React.ReactNode;
  layoutType?: 'infinite' | 'split' | 'masonry' | 'circular' | 'continuous';
}

const AlbumSlide = ({
  event,
  images,
  narrative,
  blurbs,
  isActive,
  finalStatement,
  layoutType = 'continuous'
}: AlbumSlideProps) => {
  return (
    <LayoutSelector
      layoutType={layoutType}
      images={images}
      title={event}
      description={narrative}
      finalStatement={finalStatement}
      blurbs={blurbs}
    />
  );
};

export default AlbumSlide;
