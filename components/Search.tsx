'use client';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { Input } from './ui/input';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Models } from 'node-appwrite';
import { getFiles } from '@/lib/actions/file.action';
import Thumbnail from './Thumbnail';
import FormatedDateTime from './FormatedDateTime';
import { useDebounce } from 'use-debounce';

const Search = () => {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('query') || '';
  const router = useRouter();
  const path = usePathname();

  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Models.Document[]>([]);
  const [open, setOpen] = useState(false);
  const [debounceQuery] = useDebounce(query, 400);

  useEffect(() => {
    const fetchFile = async () => {
      if (debounceQuery.length === 0) {
        setResults([]);
        setOpen(false);

        return router.push(path.replace(searchParams.toString(), ''));
      }

      const files = await getFiles({ searchText: query, types: [] });
      setResults(files.documents);
      setOpen(true);
    };

    fetchFile();
  }, [debounceQuery]);

  useEffect(() => {
    if (!searchQuery) {
      setQuery('');
    }
  }, [searchQuery]);

  const handleClickItem = (file: Models.Document) => {
    setOpen(false);
    setResults([]);

    router.push(
      `/${file.type === 'video' || file.type === 'audio' ? 'media' : file.type + 's'}?query=${query}`
    );
  };

  return (
    <div className="search">
      <div className="search-input-wrapper">
        <Image
          src="/assets/icons/search.svg"
          alt="search"
          width={24}
          height={24}
        />
        <Input
          className="search-input"
          placeholder="Search..."
          onChange={(e) => setQuery(e.target.value)}
          value={query}
        />
      </div>

      {open && (
        <ul className="search-result">
          {results.length > 0 ? (
            results.map((file) => (
              <li
                key={file.$id}
                className="flex-items-center justify-between"
                onClick={() => handleClickItem(file)}
              >
                <div className="flex cursor-pointer items-center gap-4">
                  <Thumbnail
                    type={file.type}
                    extension={file.extension}
                    className="size-9 min-w-9"
                    url={file.url}
                  />
                  <p className="subtitle-2 line-clamp-1 text-light-100">
                    {file.name}
                  </p>
                </div>
                <FormatedDateTime
                  date={file.$createdAt}
                  className="caption line-clamp-1 text-light-200"
                />
              </li>
            ))
          ) : (
            <p className="empty-result">No files found</p>
          )}
        </ul>
      )}
    </div>
  );
};

export default Search;
