import React from 'react';
import { 
  Typography, 
  Box, 
  Card, 
  CardContent, 
  CardMedia,
  Link,
  Chip,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';

const Home: React.FC = () => {
  const theme = useTheme();

  const newsItems = [
    {
      title: 'My Presentation at TRICS 2026',
      date: 'April 15, 2026',
      description: 'I successfully presented my research on "Visualization Dashboard for Criminal Court Data" at Tulane Research, Innovation, & Creativity Summit (TRICS) 2026.',
      image: '/trics2026.jpg',
      link: 'https://event.fourwaves.com/trics2026/abstracts/3e5900b1-6f4b-4365-8792-0f31f4c75cb4',
      tags: ['Poster Presentation', 'Research'],
    },
    {
      title: 'Joining the Murphy Institute as a Postdoctoral Researcher',
      date: 'August 22, 2025',
      description: 'I joined the Murphy Institute Center for Public Policy Research as a Postdoctoral Researcher in Computer Science.',
      image: '/cppr.png',
      link: 'https://murphy.tulane.edu/centers/cppr/people',
      tags: ['New Role', 'Law Informatics', 'Artificial Intelligence', 'Research'],
    },
    {
      title: 'Graduation from Tulane University',
      date: 'May 17, 2025',
      description: 'I successfully graduated from Tulane University with my PhD in Computer Science. This marks the culmination of my research journey in spatial algorithms and computational geometry.',
      image: '/graduation.jpeg',
      link: 'https://commencement.tulane.edu/2025/livestream#:~:text=Graduate%20Programs%20Recognition%20and%20Hooding%20Ceremony',
      tags: ['Graduation', 'PhD', 'Milestone'],
    },
    {
      title: 'Dissertation Defense',
      date: 'November 11, 2024',
      description: 'I successfully defended my PhD dissertation on "Map and Geographic Information Construction, Comparison and Conflation".',
      image: '/dissertation.jpg',
      link: 'https://www.proquest.com/openview/7dbf1e5be13424ad67d3b060dd4cbf80/',
      tags: ['Dissertation Defense', 'PhD', 'Milestone'],
    },
    {
      title: 'Tulane Data Hub Graduate Award',
      date: 'May 4, 2023',
      description: 'I recieved Tulane Connolly Alexander Institute for Data Science Summer Graduate Award for my research on map conflation. (Thanks to Data Hub award committee)',
      image: '/DataHUB.jpeg',
      link: 'https://tulanedatahub.com/',
      tags: ['Research', 'Award'],
    },
    {
      title: 'Best Paper Award at ACM SIGSPATIAL Spatial Gems',
      date: 'November 2, 2021',
      description: 'My presentation of Graph Sampling for Map Comparison at 2021 ACM Sigspatial Spatial Gems. (Special thanks to the organizers John Krumm, Andreas Züfle and Cyrus Shahabi)',
      image: '/spatialgems.jpg',
      link: 'https://www.spatialgems.net/videos?wix-vod-video-id=0a5234583de34a61aad39d94fd4cd0d2&wix-vod-comp-id=comp-kvqvujsp',
      tags: ['Conference', 'Presentation', 'Award'],
    },
    {
      title: 'My Career Talk for Computer Science Education Week',
      date: 'December 3, 2020',
      description: 'I recently participated in a career talk by Code Nola to promote computer science among students during CS Ed week. (Production and editing by Lucia Berliner)',
      image: '/csed.png',
      link: 'https://youtu.be/G7-izb-vWUI',
      tags: ['Talk', 'Teaching'],
    },
  ];

  return (
    <Box>

<Typography 
        variant="h4" 
        gutterBottom 
        sx={{ 
          fontWeight: 600,
          mb: 4,
        }}
      >
        Latest News
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {newsItems.map((item, index) => (
          <Card 
            key={index}
            sx={{ 
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              transition: 'transform 0.2s, box-shadow 0.2s',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: theme.shadows[4],
              },
            }}
          >
            <CardMedia
              component="img"
              sx={{
                width: { xs: '100%', sm: 240 },
                height: { xs: 200, sm: 'auto' },
                objectFit: 'cover',
              }}
              image={process.env.PUBLIC_URL + item.image}
              alt={item.title}
            />
            <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <Box sx={{ mb: 2 }}>
                {item.tags.map((tag, tagIndex) => (
                  <Chip
                    key={tagIndex}
                    label={tag}
                    size="small"
                    sx={{ 
                      mr: 1, 
                      mb: 1,
                      backgroundColor: `${theme.palette.primary.main}15`,
                      color: theme.palette.primary.main,
                      '&:hover': {
                        backgroundColor: `${theme.palette.primary.main}25`,
                      },
                    }}
                  />
                ))}
              </Box>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                {item.title}
              </Typography>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                {item.date}
              </Typography>
              <Typography variant="body1" paragraph>
                {item.description}
              </Typography>
              <Box sx={{ mt: 'auto' }}>
                <Link 
                  href={item.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  sx={{ 
                    color: theme.palette.primary.main,
                    textDecoration: 'none',
                    '&:hover': {
                      textDecoration: 'underline',
                    },
                  }}
                >
                  Learn more →
                </Link>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Home; 