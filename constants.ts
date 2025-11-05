
import type { Translations } from './types';

export const TRANSLATIONS: Translations = {
    EN: {
        title: 'Sketch-bli',
        subtitle: 'Your sketch becomes a scene from a Ghibli animation.',
        canvasTitle: 'Sketch Canvas',
        canvasSubtitle: 'Draw anything you can imagine.',
        resultTitle: 'Your Masterpiece',
        resultSubtitle: 'The AI-transformed result will appear here.',
        promptPlaceholder: 'e.g., "A girl reading a book under a tree"',
        transformButton: 'Transform',
        transformingButton: 'Transforming...',
        pen: 'Pen',
        brushSize: 'Brush Size',
        color: 'Color',
        clear: 'Clear All',
        download: 'Download',
        loadingMessage: 'Creating your masterpiece... This might take a moment.',
        errorTransform: 'An error occurred during transformation. Please try again.',
        errorNoSketchOrPrompt: 'Please draw something or enter a description!',
    },
    KO: {
        title: '스케치브리',
        subtitle: '당신의 스케치가 지브리 애니메이션의 한 장면이 됩니다.',
        canvasTitle: '스케치 캔버스',
        canvasSubtitle: '상상하는 무엇이든 자유롭게 그려보세요.',
        resultTitle: '당신의 작품',
        resultSubtitle: 'AI가 변환한 결과가 여기에 나타납니다.',
        promptPlaceholder: '예: "나무 아래에서 책을 읽는 소녀"',
        transformButton: '변환하기',
        transformingButton: '변환 중...',
        pen: '펜',
        brushSize: '브러시 크기',
        color: '색상',
        clear: '전체 지우기',
        download: '다운로드',
        loadingMessage: '당신의 작품을 만들고 있어요... 잠시만 기다려주세요.',
        errorTransform: '변환 중 오류가 발생했습니다. 다시 시도해주세요.',
        errorNoSketchOrPrompt: '그림을 그리거나 설명을 입력해주세요!',
    },
};

export const COLORS = ['#000000', '#E74C3C', '#3498DB', '#2ECC71', '#F1C40F', '#9B59B6', '#FFFFFF'];
export const BRUSH_SIZES = [2, 5, 10];