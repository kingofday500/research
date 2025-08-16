import { mergeClass } from 'helpers/utils/string';
import Image, { StaticImageData } from 'next/image';
import { useEffect, useState } from 'react';

interface ICustomImageProps {
  next?: boolean;
  src: string | StaticImageData | null;
  width: number;
  height: number;
  unoptimized?: boolean;
  alt: string;
  className?: string;
  avatar?: boolean;
  priority?: boolean;
  bordered?: boolean;
  avatarCharacter?: string;
  blurUrl?: string | null;
  loading?: 'lazy' | 'eager' | undefined;
  [key: string]: any;
}
export default function ({
  next = true,
  src,
  alt,
  width,
  height,
  unoptimized=true,
  avatar,
  bordered = true,
  className,
  priority,
  avatarCharacter,
  blurUrl,
  loading = 'lazy',
  ...rest
}: ICustomImageProps) {
  const isRemote = typeof src === 'string' && src?.startsWith('/public');
  const [imgSrc, setImgSrc] = useState<string | StaticImageData | null>(src);
  const fontSize = width > 30 ? '1rem' : width > 23 ? '.75rem' : '.75rem';
  useEffect(() => {
    if (src !== imgSrc) setImgSrc(src);
  }, [src]);
  return (
    <>
      {avatar && !src ? (
        <span
          style={{ width: width,minWidth: width, height: height, fontSize: fontSize }}
          className={`avatar circle ${bordered ? 'bordered-avatar' : ''}`}
        >
          {avatarCharacter ? avatarCharacter[0] : alt?.length ? alt[0] : null}
        </span>
      ) : next ? (
        <Image
          priority={priority}
          src={
            !imgSrc ||
            //config.useMockForAllApis ||
            (isRemote && process.env.NODE_ENV === 'development')
              ? '/img/no-image.webp'
              : imgSrc
          }
          onError={(e) => {
            e.preventDefault();
            console.log('iamge-error', e);
            setImgSrc('/img/no-image.webp');
          }}
          quality={100}
          width={width}
          loading={loading}
          height={height}
          alt={alt ?? 'image'}
          placeholder={blurUrl ? 'blur' : 'empty'}
          blurDataURL={blurUrl ? blurUrl : undefined}
          unoptimized={unoptimized}
          // className={`${avatar ? 'avatar circle' : ''} ${
          //   avatar && bordered ? 'bordered-avatar' : ''
          // } ${className ?? ''}`}
          className={mergeClass(
            [Boolean(avatar), 'avatar circle'],
            [Boolean(avatar) && bordered, 'bordered-avatar'],
            [Boolean(className), className!]
          )}
          {...rest}
        />
      ) : (
        <img
          src={imgSrc! as string | undefined}
          width={width}
          height={height}
          alt={alt}
          {...rest}
        />
      )}
    </>
  );
}
