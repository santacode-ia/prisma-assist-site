/** Current pathname, also during build-time prerendering (where there is no window). */
let serverPath = '/';
export function setServerPath(path:string){ serverPath = path; }
export function currentPath(){
  const path = typeof window === 'undefined' ? serverPath : window.location.pathname;
  return path.replace(/\/$/,'') || '/';
}
