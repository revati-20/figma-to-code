aW1wb3J0 React from 'react';
import { Link } from 'react-router-dom';

const Roadmap = ({ path }) => (
  <div className="flex items-center gap-3 text-base font-normal text-gray-500">
    {path.map((segment, index) => (
      <React.Fragment key={index}>
        <Link to={`/${segment.toLowerCase().replace(/\s/g, '-')}`} className="hover:underline text-black">
          {segment}
        </Link>
        {index < path.length - 1 && (
          <span className="text-gray-400">/</span>
        )}
      </React.Fragment>
    ))}
  </div>
);

export default Roadmap;
