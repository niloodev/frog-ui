"use client";

import {
  Button,
  IconButton,
  ImageIcon,
  RotateIcon,
  Slider,
} from "@/components/atoms";

import type { ImageCropperLabels } from "../../ImageCropper.types";
import { placeBehind } from "../../ImageCropper.utils";
import type { Crop, Size } from "../../ImageCropper.utils";
import { useCropStage } from "./CropStage.hook";

interface CropStageProps {
  url: string;
  start: Crop;
  aspect: number;
  maxZoom: number;
  labels: ImageCropperLabels;
  onBroken: () => void;
  isCutting: boolean;
  onCancel: () => void;
  onFinish: (picture: HTMLImageElement, natural: Size, crop: Crop) => void;
}

/** The picture behind a window. Moving it chooses what stays. */
export function CropStage({
  url,
  start,
  aspect,
  maxZoom,
  labels: {
    stage:
      stageLabel = "Picture. Arrow keys move it, plus and minus zoom, R turns, Escape cancels",
    zoom: zoomLabel = "Zoom",
    turn: turnLabel = "Turn to the right",
    done: doneLabel = "Use it",
    cancel: cancelLabel = "Cancel",
  },
  onBroken,
  isCutting,
  onCancel,
  onFinish,
}: CropStageProps) {
  const { stageRef, windowRef, pictureRef, natural, crop, ...stage } =
    useCropStage({ start, aspect, maxZoom });
  const place = natural && placeBehind(natural, aspect, crop);

  return (
    <>
      <div
        ref={stageRef}
        role="application"
        tabIndex={0}
        data-start
        data-moving={stage.moving || undefined}
        aria-label={stageLabel}
        className="frog-image-cropper__stage"
        {...stage.stageProps}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            onCancel();
          } else stage.stageProps.onKeyDown(event);
        }}
      >
        <div ref={windowRef} className="frog-image-cropper__window">
          <div className="frog-image-cropper__sheet" style={place?.sheet}>
            <img
              ref={pictureRef}
              src={url}
              alt=""
              draggable={false}
              hidden={!place}
              style={place?.picture}
              onLoad={() => (stage.measure() ? undefined : onBroken())}
              onError={onBroken}
            />
          </div>
          <span className="frog-image-cropper__shade" />
          <span className="frog-image-cropper__marks" />
        </div>
      </div>
      <div className="frog-image-cropper__bar">
        <div className="frog-image-cropper__zoom">
          <ImageIcon size="0.75rem" />
          <Slider
            aria-label={zoomLabel}
            min={1}
            max={maxZoom}
            step={(maxZoom - 1) / 20}
            value={crop.zoom}
            onValueChange={stage.setZoom}
          />
          <ImageIcon size="1.125rem" />
        </div>
        <IconButton
          size="sm"
          variant="outline"
          label={turnLabel}
          icon={<RotateIcon />}
          onClick={stage.turn}
        />
        <div className="frog-image-cropper__answers">
          <Button size="sm" variant="ghost" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button
            size="sm"
            disabled={!natural}
            loading={isCutting}
            onClick={() =>
              natural && onFinish(pictureRef.current!, natural, crop)
            }
          >
            {doneLabel}
          </Button>
        </div>
      </div>
    </>
  );
}
