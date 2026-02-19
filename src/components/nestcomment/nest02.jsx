import './nest-bg.css';

  const countNodeDegree = (node, deg) => {
    let cnt = node.degree === deg ? 1 : 0;
    if (node.children && node.children.length) {
      for (const child of node.children) {
        cnt += countNodeDegree(child, deg);
      }
    }
    return cnt;
  };




  