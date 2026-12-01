import { useContext, useState } from "react";
import {
  TextTranslationViewerMuncher,
  TextTranslationEditorMuncher,
} from "pankosmia-text_translation-muncher";

import {
  AudioTranslationEditorMuncher,
  AudioTranslationViewerMuncher,
} from "pankosmia-audio_translation-muncher";
import {
  BcvNotesViewerMuncher,
  BcvNotesEditorMuncher,
  BcvQuestionsViewerMuncher,
  useBCVNavigation,
} from "pankosmia-bcv-muncher";

import { BcvArticlesViewerMuncher } from "pankosmia-bcv_articles-muncher";
import { BcvImagesViewerMuncher } from "pankosmia-bcv_images-muncher";
import { BcvVideosViewerMuncher } from "pankosmia-bcv_videos-muncher";
import TastelessMuncher from "../../munchers/Tasteless/TastelessMuncher";
import "./tiles_styles.css";
import VideoLinksViewerMuncher from "../../munchers/VideoLinks/VideoLinksViewerMuncher";
import { BookIntroViewerMuncher } from "pankosmia-book_intro-muncher";

import { OBSViewerMuncher, OBSEditorMuncher } from "pankosmia-obs-muncher";
import { OBSNotesViewerMuncher } from "pankosmia-obs_notes-muncher";
import { OBSQuestionsViewerMuncher } from "pankosmia-obs_questions-muncher";
import { OBSArticlesViewerMuncher } from "pankosmia-obs_articles-muncher";

import { TranslationPlanViewerMuncher } from "pankosmia-translation_plan-muncher";
import { JuxtalinearViewerMuncher } from "pankosmia-juxta-muncher";
import { JuxtaDraftingEditor } from "pankosmia-juxta-muncher";

import OBSContext from "../../contexts/obsContext";
import {
  currentProjectContext,
  bcvContext,
  debugContext,
  i18nContext,
  typographyContext,
  wordContext,
  netContext,
  snippetContext,
  productContext,
} from "pankosmia-rcl";
function WorkspaceCard({ metadata, style, distractionModeCount }) {
  const [modified, setModified] = useState(false);
  const navigationBcv = useBCVNavigation();

  const { bcvRef } = useContext(bcvContext);
  const { systemBcv } = useContext(bcvContext);
  const { debugRef } = useContext(debugContext);
  const { i18nRef } = useContext(i18nContext);
  const { typographyRef } = useContext(typographyContext);
  const { currentProjectRef } = useContext(currentProjectContext);
  const { obs, setObs } = useContext(OBSContext);
  const { word } = useContext(wordContext);
  const { enabledRef } = useContext(netContext);
  const { snippet } = useContext(snippetContext);
  const { product } = useContext(productContext);

  const sbScriptDir = metadata?.script_direction
    ? metadata.script_direction.toLowerCase()
    : undefined;
  const sbScriptDirSet = sbScriptDir === "ltr" || sbScriptDir === "rtl";
  if (!metadata.primary && distractionModeCount % 2 > 0) {
    return (
      <div
        style={{
          ...style,
          backgroundImage:
            'url("/api/app-resources/pages/workspace/tile_blur.png")',
          filter: "blur(1px)",
        }}
        dir={sbScriptDirSet ? sbScriptDir : undefined}
      ></div>
    );
  }
  // Override tailwind with lineHeight: 'normal' to support Awami Nastaliq
  if (metadata.primary && metadata.flavor === "textTranslation") {
    return (
      <div
        style={{ ...style, lineHeight: "normal" }}
        dir={sbScriptDirSet ? sbScriptDir : undefined}
      >
        <TextTranslationEditorMuncher
          metadata={metadata}
          systemBcv={systemBcv}
          debugRef={debugRef}
          i18nRef={i18nRef}
          product={product}
          typographyRef={typographyRef}
          currentProjectRef={currentProjectRef}
          bcvRef={bcvRef}
        />
      </div>
    );
  }
  // Override tailwind with lineHeight: 'normal' to support Awami Nastaliq
  if (metadata.flavor === "textTranslation") {
    return (
      <div
        style={{ ...style, lineHeight: "normal" }}
        dir={sbScriptDirSet ? sbScriptDir : undefined}
      >
        <TextTranslationViewerMuncher
          metadata={metadata}
          debugRef={debugRef}
          systemBcv={systemBcv}
          i18nRef={i18nRef}
          snippet={snippet}
          word={word}
        />
      </div>
    );
  }
  if (metadata.primary && metadata.flavor === "audioTranslation") {
    return (
      <div style={style} dir={sbScriptDirSet ? sbScriptDir : undefined}>
        <AudioTranslationEditorMuncher
          metadata={metadata}
          debugRef={debugRef}
          i18nRef={i18nRef}
        />
      </div>
    );
  }
  // This component is using TW fonts and lineHeight, though also does not currently display translated words.
  if (metadata.flavor === "audioTranslation") {
    return (
      <div style={style} dir={sbScriptDirSet ? sbScriptDir : undefined}>
        <AudioTranslationViewerMuncher
          metadata={metadata}
          debugRef={debugRef}
          i18nRef={i18nRef}
          systemBcv={systemBcv}
        />
      </div>
    );
  }
  // This component has TW and MUI lineHeights and fonts interfering!
  if (metadata.primary && metadata.flavor.toLowerCase() === "x-bcvnotes") {
    return (
      <div style={style} dir={sbScriptDirSet ? sbScriptDir : undefined}>
        {systemBcv?.bookCode && (
          <BcvNotesEditorMuncher
            metadata={metadata}
            debugRef={debugRef}
            i18nRef={i18nRef}
            systemBcv={systemBcv}
            bcvRef={bcvRef}
            navigation={navigationBcv}
            currentProjectRef={currentProjectRef}
          />
        )}
      </div>
    );
  }
  // Override tailwind with lineHeight: 'normal' to support Awami Nastaliq
  if (metadata.flavor.toLowerCase() === "x-bcvnotes") {
    return (
      <div
        style={{ ...style, lineHeight: "normal" }}
        dir={sbScriptDirSet ? sbScriptDir : undefined}
      >
        <BcvNotesViewerMuncher
          metadata={metadata}
          debugRef={debugRef}
          i18nRef={i18nRef}
          systemBcv={systemBcv}
        />
      </div>
    );
  }
  // Override tailwind with lineHeight: 'normal' to support Awami Nastaliq
  if (metadata.flavor.toLowerCase() === "x-bnotes") {
    return (
      <div
        style={{ ...style, lineHeight: "normal" }}
        dir={sbScriptDirSet ? sbScriptDir : undefined}
      >
        <BookIntroViewerMuncher
          metadata={metadata}
          systemBcv={systemBcv}
          debugRef={debugRef}
          i18nRef={i18nRef}
        />
      </div>
    );
  }
  // This component has TW and MUI lineHeights and fonts interfering!
  if (metadata.primary && metadata.flavor.toLowerCase() === "x-juxtalinear") {
    return (
      <div style={style} dir={sbScriptDirSet ? sbScriptDir : undefined}>
        <JuxtaDraftingEditor
          metadata={metadata}
          modified={modified}
          setModified={setModified}
          bcvRef={bcvRef}
          debugRef={debugRef}
          i18nRef={i18nRef}
          currentProjectRef={currentProjectRef}
        />
      </div>
    );
  }
  // Override tailwind with lineHeight: 'normal' to support Awami Nastaliq
  if (metadata.flavor.toLowerCase() === "x-juxtalinear") {
    return (
      <div
        style={{ ...style, lineHeight: "normal" }}
        dir={sbScriptDirSet ? sbScriptDir : undefined}
      >
        <JuxtalinearViewerMuncher
          metadata={metadata}
          bcvRef={bcvRef}
          debugRef={debugRef}
          i18nRef={i18nRef}
          currentProjectRef={currentProjectRef}
        />
      </div>
    );
  }
  // This component has TW and MUI lineHeights and fonts interfering!
  if (metadata.primary && metadata.flavor.toLowerCase() === "x-bcvquestions") {
    return (
      <div style={style} dir={sbScriptDirSet ? sbScriptDir : undefined}>
        <BcvNotesEditorMuncher
          metadata={metadata}
          debugRef={debugRef}
          i18nRef={i18nRef}
          systemBcv={systemBcv}
          bcvRef={bcvRef}
          navigation={navigationBcv}
          currentProjectRef={currentProjectRef}
        />
      </div>
    );
  }
  // This component has TW and MUI lineHeights and fonts interfering!
  if (metadata.flavor.toLowerCase() === "x-bcvquestions") {
    return (
      <div style={style} dir={sbScriptDirSet ? sbScriptDir : undefined}>
        {systemBcv?.bookCode && (
          <BcvQuestionsViewerMuncher
            metadata={metadata}
            debugRef={debugRef}
            bcvRef={bcvRef}
            i18nRef={i18nRef}
            systemBcv={systemBcv}
          />
        )}
      </div>
    );
  }
  // This component has TW and MUI lineHeights and fonts interfering!
  if (metadata.flavor.toLowerCase() === "x-bcvarticles") {
    return (
      <div style={style} dir={sbScriptDirSet ? sbScriptDir : undefined}>
        <BcvArticlesViewerMuncher
          metadata={metadata}
          debugRef={debugRef}
          i18nRef={i18nRef}
          word={word}
          enabledRef={enabledRef}
          systemBcv={systemBcv}
        />
      </div>
    );
  }
  // This component is built with TW classes with line heights interfering with AwamiNastliq's need for normal if/when caption translations become available.
  if (metadata.flavor.toLowerCase() === "x-bcvimages") {
    return (
      <div style={style} dir={sbScriptDirSet ? sbScriptDir : undefined}>
        <BcvImagesViewerMuncher
          metadata={metadata}
          debugRef={debugRef}
          i18nRef={i18nRef}
          systemBcv={systemBcv}
        />
      </div>
    );
  }
  // Override tailwind with lineHeight: 'normal' to support Awami Nastaliq
  if (metadata.flavor === "x-videolinks") {
    return (
      <div
        style={{ ...style, lineHeight: "normal" }}
        dir={sbScriptDirSet ? sbScriptDir : undefined}
      >
        <VideoLinksViewerMuncher metadata={metadata} />
      </div>
    );
  }
  // This component has TW and MUI lineHeights and fonts interfering!
  if (metadata.primary && metadata.flavor === "textStories") {
    return (
      <div style={style} dir={sbScriptDirSet ? sbScriptDir : undefined}>
        <OBSEditorMuncher
          metadata={metadata}
          debugRef={debugRef}
          i18nRef={i18nRef}
          obs={obs}
          setObs={setObs}
        />
      </div>
    );
  }
  // Override tailwind with lineHeight: 'normal' to support Awami Nastaliq
  if (metadata.flavor === "textStories") {
    return (
      <div
        style={{ ...style, lineHeight: "normal" }}
        dir={sbScriptDirSet ? sbScriptDir : undefined}
      >
        <OBSViewerMuncher
          metadata={metadata}
          bcvRef={bcvRef}
          debugRef={debugRef}
          i18nRef={i18nRef}
          obs={obs}
          setObs={setObs}
        />
      </div>
    );
  }
  // This component has TW and MUI lineHeights and fonts interfering!
  if (metadata.flavor.toLowerCase() === "x-obsquestions") {
    return (
      <div style={style} dir={sbScriptDirSet ? sbScriptDir : undefined}>
        <OBSQuestionsViewerMuncher
          metadata={metadata}
          debugRef={debugRef}
          obs={obs}
        />
      </div>
    );
  }
  // Override tailwind with lineHeight: 'normal' to support Awami Nastaliq
  if (metadata.flavor.toLowerCase() === "x-obsnotes") {
    return (
      <div
        style={{ ...style, lineHeight: "normal" }}
        dir={sbScriptDirSet ? sbScriptDir : undefined}
      >
        <OBSNotesViewerMuncher
          metadata={metadata}
          debugRef={debugRef}
          obs={obs}
        />
      </div>
    );
  }
  // This component has TW and MUI lineHeights and fonts interfering!
  if (metadata.flavor.toLowerCase() === "x-obsarticles") {
    return (
      <div style={style} dir={sbScriptDirSet ? sbScriptDir : undefined}>
        <OBSArticlesViewerMuncher
          metadata={metadata}
          debugRef={debugRef}
          obs={obs}
        />
      </div>
    );
  }
  // This component is built with TW classes with line heights interfering with AwamiNastliq's need for Normal if/when useful videos with translated captions become available.
  if (metadata.flavor.toLowerCase() === "x-bcvvideo") {
    return (
      <div style={style} dir={sbScriptDirSet ? sbScriptDir : undefined}>
        <BcvVideosViewerMuncher
          metadata={metadata}
          debugRef={debugRef}
          i18nRef={i18nRef}
          systemBcv={systemBcv}
        />
      </div>
    );
  }
  // Override tailwind with lineHeight: 'normal' to support Awami Nastaliq
  if (metadata.flavor.toLowerCase() === "x-translationplan") {
    return (
      <div style={{ ...style, lineHeight: "normal" }}>
        <TranslationPlanViewerMuncher
          metadata={metadata}
          systemBcv={systemBcv}
          debugRef={debugRef}
          i18nRef={i18nRef}
          typographyRef={typographyRef}
        />
      </div>
    );
  }

  // DO NOT REMOVE! Fallback so that an element is always returned
  return (
    <div style={style} dir={sbScriptDirSet ? sbScriptDir : undefined}>
      <TastelessMuncher metadata={metadata} />
    </div>
  );
}

export default WorkspaceCard;
