import { ref, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage } from './firebase';

export interface UploadProgress {
    progress: number;
    status: 'uploading' | 'completed' | 'error';
    url?: string;
    error?: string;
}

/**
 * 이미지를 Firebase Storage에 업로드
 * @param file - 업로드할 파일
 * @param folder - 저장할 폴더 (기본: 'portfolios')
 * @param onProgress - 진행률 콜백
 * @returns 업로드된 이미지의 다운로드 URL
 */
export const uploadImage = (
    file: File,
    folder: string = 'portfolios',
    onProgress?: (progress: UploadProgress) => void
): Promise<string> => {
    return new Promise((resolve, reject) => {
        // 파일 이름에 타임스탬프 추가하여 고유성 보장
        const timestamp = Date.now();
        const fileName = `${timestamp}_${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
        const storageRef = ref(storage, `${folder}/${fileName}`);

        const uploadTask = uploadBytesResumable(storageRef, file);

        uploadTask.on(
            'state_changed',
            (snapshot) => {
                const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                onProgress?.({
                    progress,
                    status: 'uploading'
                });
            },
            (error) => {
                onProgress?.({
                    progress: 0,
                    status: 'error',
                    error: error.message
                });
                reject(error);
            },
            async () => {
                try {
                    const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
                    onProgress?.({
                        progress: 100,
                        status: 'completed',
                        url: downloadURL
                    });
                    resolve(downloadURL);
                } catch (error) {
                    reject(error);
                }
            }
        );
    });
};

/**
 * Firebase Storage에서 이미지 삭제
 * @param url - 삭제할 이미지의 URL
 */
export const deleteImage = async (url: string): Promise<void> => {
    try {
        // Firebase Storage URL에서 경로 추출
        const baseUrl = 'https://firebasestorage.googleapis.com';
        if (!url.startsWith(baseUrl)) {
            // Firebase Storage URL이 아니면 무시
            return;
        }

        // URL에서 파일 경로 추출
        const matches = url.match(/\/o\/(.+?)\?/);
        if (matches && matches[1]) {
            const filePath = decodeURIComponent(matches[1]);
            const fileRef = ref(storage, filePath);
            await deleteObject(fileRef);
        }
    } catch (error) {
        console.warn('Failed to delete image:', error);
        // 삭제 실패해도 에러를 throw하지 않음 (외부 URL일 수 있음)
    }
};

/**
 * 파일이 이미지인지 확인
 */
export const isValidImageFile = (file: File): boolean => {
    const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    return validTypes.includes(file.type);
};

/**
 * 파일 크기 검증 (기본 최대 5MB)
 */
export const isValidFileSize = (file: File, maxSizeMB: number = 5): boolean => {
    const maxBytes = maxSizeMB * 1024 * 1024;
    return file.size <= maxBytes;
};
