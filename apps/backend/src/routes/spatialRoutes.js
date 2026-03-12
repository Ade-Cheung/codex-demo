import { Router } from 'express';
import {
  genericSpatialQuery,
  getFeatures,
  getLayers,
  getNearbyFeatures,
  searchFeatures
} from '../services/geojsonService.js';

const router = Router();


router.get('/layers', async (_req, res, next) => {
  try {
    const data = await getLayers();
    return res.json({ layers: data });
  } catch (error) {
    return next(error);
  }
});

router.get('/features', async (req, res, next) => {
  try {
    const { bbox, layer = 'all' } = req.query;
    const bboxValues = bbox
      ? bbox.split(',').map((value) => Number.parseFloat(value.trim()))
      : null;

    if (bboxValues && (bboxValues.length !== 4 || bboxValues.some(Number.isNaN))) {
      return res.status(400).json({ error: 'bbox must be in the format minX,minY,maxX,maxY' });
    }

    const data = await getFeatures({ bbox: bboxValues, layer });
    return res.json(data);
  } catch (error) {
    return next(error);
  }
});

router.get('/nearby', async (req, res, next) => {
  try {
    const lat = Number.parseFloat(req.query.lat);
    const lng = Number.parseFloat(req.query.lng);
    const radius = Number.parseFloat(req.query.radius || '1000');

    if ([lat, lng, radius].some(Number.isNaN)) {
      return res.status(400).json({ error: 'lat, lng and radius must be numbers' });
    }

    const data = await getNearbyFeatures({ lat, lng, radius });
    return res.json(data);
  } catch (error) {
    return next(error);
  }
});

router.get('/search', async (req, res, next) => {
  try {
    const q = (req.query.q || '').toString().trim();
    if (!q) {
      return res.status(400).json({ error: 'q is required' });
    }

    const data = await searchFeatures(q);
    return res.json(data);
  } catch (error) {
    return next(error);
  }
});

router.post('/query', async (req, res, next) => {
  try {
    const { lng, lat, radius, predicate } = req.body || {};

    if ([lat, lng].some((value) => Number.isNaN(Number.parseFloat(value)))) {
      return res.status(400).json({ error: 'lat and lng are required numbers' });
    }

    const data = await genericSpatialQuery({
      lat: Number.parseFloat(lat),
      lng: Number.parseFloat(lng),
      radius: Number.parseFloat(radius || 1000),
      predicate
    });

    return res.json(data);
  } catch (error) {
    return next(error);
  }
});

export default router;
